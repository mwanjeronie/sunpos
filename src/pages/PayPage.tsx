import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useAccount } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/Navbar";
import { WalletBar } from "@/components/WalletConnectors";
import { PaymentReceipt } from "@/components/PaymentReceipt";
import { ensureLifi, getQuote } from "@/lib/lifi";
import { SOLANA_CHAIN_ID, SOLANA_USDC_MINT } from "@/lib/wallet-config";
import type { LiFiStep, Step } from "@lifi/types";
import { ArrowDown, Loader2, ShieldCheck, Sparkles, Zap, AlertCircle } from "lucide-react";

function errorMessage(e: unknown, fallback: string) {
  return e instanceof Error ? e.message : fallback;
}

type SourceToken = {
  chainId: number;
  address: string;
  symbol: string;
  decimals: number;
  name: string;
};

const SOURCE_TOKENS: SourceToken[] = [
  {
    chainId: 1,
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    symbol: "USDC",
    decimals: 6,
    name: "USDC on Ethereum",
  },
  {
    chainId: 1,
    address: "0x0000000000000000000000000000000000000000",
    symbol: "ETH",
    decimals: 18,
    name: "ETH on Ethereum",
  },
  {
    chainId: 42161,
    address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    symbol: "USDC",
    decimals: 6,
    name: "USDC on Arbitrum",
  },
  {
    chainId: 10,
    address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
    symbol: "USDC",
    decimals: 6,
    name: "USDC on Optimism",
  },
  {
    chainId: 137,
    address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
    symbol: "USDC",
    decimals: 6,
    name: "USDC on Polygon",
  },
  {
    chainId: 8453,
    address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    symbol: "USDC",
    decimals: 6,
    name: "USDC on Base",
  },
  {
    chainId: 56,
    address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
    symbol: "USDC",
    decimals: 18,
    name: "USDC on BSC",
  },
  {
    chainId: SOLANA_CHAIN_ID,
    address: "11111111111111111111111111111111",
    symbol: "SOL",
    decimals: 9,
    name: "SOL on Solana",
  },
];

export default function PayPage() {
  const [searchParams] = useSearchParams();
  const [recipient, setRecipient] = useState(searchParams.get("to") ?? "");
  const [amount, setAmount] = useState(searchParams.get("amount") ?? "");
  const [label] = useState(searchParams.get("label") ?? "");
  const [tokenIdx, setTokenIdx] = useState(0);
  const [quote, setQuote] = useState<LiFiStep | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "executing" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [routeSteps, setRouteSteps] = useState<Step[] | undefined>(undefined);

  const { address: evmAddress } = useAccount();
  const { publicKey: solPublicKey } = useWallet();

  useEffect(() => {
    ensureLifi();
  }, []);

  const token = SOURCE_TOKENS[tokenIdx];
  const isSolanaSource = token.chainId === SOLANA_CHAIN_ID;
  const fromAddress = isSolanaSource ? solPublicKey?.toBase58() : evmAddress;

  const usdcAmount = useMemo(() => {
    if (!amount) return "0";
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) return "0";
    return Math.floor(n * 1_000_000).toString();
  }, [amount]);

  async function handleQuote() {
    setError(null);
    setQuote(null);
    if (!recipient) return setError("Recipient Solana address required");
    if (!amount || Number(amount) <= 0) return setError("Enter an amount");
    if (!fromAddress) return setError("Connect the matching wallet first");

    setQuoting(true);
    try {
      ensureLifi();
      const q = await getQuote({
        fromChain: token.chainId,
        toChain: SOLANA_CHAIN_ID,
        fromToken: token.address,
        toToken: SOLANA_USDC_MINT,
        fromAmount: estimateFromAmount(token, usdcAmount),
        fromAddress,
        toAddress: recipient,
        slippage: 0.01,
      });
      setQuote(q);
    } catch (e: unknown) {
      setError(errorMessage(e, "Failed to get a route. Try a different source token or amount."));
    } finally {
      setQuoting(false);
    }
  }

  async function handlePay() {
    if (!quote) return;
    setStatus("executing");
    setStatusMsg("Confirm in your wallet…");
    setRouteSteps(undefined);
    try {
      const { executeRoute, convertQuoteToRoute } = await import("@lifi/sdk");
      const route = convertQuoteToRoute(quote);
      const executed = await executeRoute(route, {
        updateRouteHook: (r) => {
          setRouteSteps([...r.steps]);
          const last = r.steps[r.steps.length - 1];
          const proc = last?.execution?.process?.[last.execution.process.length - 1];
          if (proc)
            setStatusMsg(`${proc.type}: ${proc.status}${proc.message ? " — " + proc.message : ""}`);
        },
      });
      setRouteSteps([...executed.steps]);
      setStatus("success");
      setStatusMsg("Payment delivered in USDC on Solana 🎉");
    } catch (e: unknown) {
      setStatus("error");
      setStatusMsg(errorMessage(e, "Payment failed"));
    }
  }

  function resetAll() {
    setStatus("idle");
    setStatusMsg("");
    setRouteSteps(undefined);
    setQuote(null);
  }

  const ready = !!recipient && !!amount && !!fromAddress;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 lg:py-16">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center">
            <Badge className="w-fit gap-1.5 rounded-full bg-foreground text-background hover:bg-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Powered by LI.FI · Solana
            </Badge>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Pay any merchant in
              <span className="ml-3 inline-block rounded-2xl bg-sun px-3 py-1 shadow-soft">
                USDC on Solana
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Spend tokens from <strong>any chain</strong> — Ethereum, Arbitrum, Base, Polygon, BSC
              or Solana itself. We bridge & swap so the merchant always gets clean USDC.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <WalletBar />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
              <Feature icon={<Zap className="h-4 w-4" />} title="One-click" sub="Best route auto" />
              <Feature
                icon={<ShieldCheck className="h-4 w-4" />}
                title="Non-custodial"
                sub="You sign, you send"
              />
              <Feature
                icon={<Sparkles className="h-4 w-4" />}
                title="20+ chains"
                sub="Any token in"
              />
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Are you a merchant?{" "}
              <Link
                to="/receive"
                className="font-semibold text-foreground underline underline-offset-4"
              >
                Create a payment request →
              </Link>
            </p>
          </div>

          {status === "success" || status === "error" ? (
            <PaymentReceipt
              data={{ status, message: statusMsg, steps: routeSteps, recipient, amount }}
              onClose={resetAll}
            />
          ) : (
            <Card className="rounded-3xl border-2 border-foreground/5 shadow-soft">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-2xl">Send a payment</CardTitle>
                {label && (
                  <p className="text-sm text-muted-foreground">
                    For: <span className="font-medium text-foreground">{label}</span>
                  </p>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="to">Recipient (Solana address)</Label>
                  <Input
                    id="to"
                    placeholder="e.g. 7xKXt…"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="mt-1.5 h-12 rounded-xl bg-white font-mono text-sm"
                  />
                </div>

                <div>
                  <Label htmlFor="amount">Amount (USDC)</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="amount"
                      type="number"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="h-14 rounded-xl bg-white pr-20 text-2xl font-semibold"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg bg-sun px-2.5 py-1 text-sm font-semibold">
                      USDC
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background">
                    <ArrowDown className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <Label>Pay with</Label>
                  <select
                    value={tokenIdx}
                    onChange={(e) => setTokenIdx(Number(e.target.value))}
                    className="mt-1.5 h-12 w-full rounded-xl border border-input bg-white px-3 text-sm font-medium"
                  >
                    {SOURCE_TOKENS.map((t, i) => (
                      <option key={i} value={i}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {quote && (
                  <div className="rounded-xl border border-border bg-secondary/40 p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">You send</span>
                      <span className="font-semibold">
                        {formatAmount(quote.action.fromAmount, quote.action.fromToken.decimals)}{" "}
                        {quote.action.fromToken.symbol}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recipient gets</span>
                      <span className="font-semibold">
                        ≈ {formatAmount(quote.estimate.toAmount, quote.action.toToken.decimals)}{" "}
                        USDC
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Route</span>
                      <span className="font-semibold">{quote.toolDetails?.name ?? quote.tool}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. time</span>
                      <span className="font-semibold">
                        {Math.round(quote.estimate.executionDuration ?? 0)}s
                      </span>
                    </div>
                  </div>
                )}

                {status === "executing" && (
                  <div className="flex items-start gap-2 rounded-xl bg-foreground/5 p-3 text-sm text-foreground">
                    <Loader2 className="mt-0.5 h-4 w-4 animate-spin" />
                    <span>{statusMsg}</span>
                  </div>
                )}

                <Separator />

                {!quote ? (
                  <Button
                    size="lg"
                    className="h-14 w-full rounded-xl bg-foreground text-background text-base font-semibold hover:bg-foreground/90"
                    onClick={handleQuote}
                    disabled={!ready || quoting}
                  >
                    {quoting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding best route…
                      </>
                    ) : (
                      "Get quote"
                    )}
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="h-14 flex-1 rounded-xl"
                      onClick={() => setQuote(null)}
                      disabled={status === "executing"}
                    >
                      Edit
                    </Button>
                    <Button
                      size="lg"
                      className="h-14 flex-[2] rounded-xl bg-sun text-primary-foreground text-base font-semibold hover:brightness-95"
                      onClick={handlePay}
                      disabled={status === "executing"}
                    >
                      {status === "executing" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Paying…
                        </>
                      ) : (
                        `Pay ${amount} USDC`
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </section>
      </main>
    </div>
  );
}

function Feature({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white/70 p-3">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-sun">{icon}</span>
      <p className="mt-2 text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function formatAmount(raw: string, decimals: number) {
  try {
    const n = Number(BigInt(raw)) / 10 ** decimals;
    return n.toLocaleString(undefined, { maximumFractionDigits: 6 });
  } catch {
    return raw;
  }
}

function estimateFromAmount(token: SourceToken, usdcRawAmount: string) {
  if (token.symbol === "USDC") {
    if (token.decimals === 6) return usdcRawAmount;
    if (token.decimals === 18) return (BigInt(usdcRawAmount) * 10n ** 12n).toString();
  }
  return usdcRawAmount;
}
