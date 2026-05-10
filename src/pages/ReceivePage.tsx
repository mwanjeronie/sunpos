import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import QRCode from "react-qr-code";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/Navbar";
import { Copy, Check, ExternalLink, QrCode } from "lucide-react";
import { useWallet } from "@solana/wallet-adapter-react";
import { SolanaConnectButton } from "@/components/WalletConnectors";

export default function ReceivePage() {
  const { publicKey } = useWallet();
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (publicKey) setAddress(publicKey.toBase58());
  }, [publicKey]);
  const [amount, setAmount] = useState("");
  const [label, setLabel] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const link = useMemo(() => {
    if (!address || !amount) return "";
    const u = new URL(origin || "https://example.com");
    u.pathname = "/";
    u.searchParams.set("to", address);
    u.searchParams.set("amount", amount);
    if (label) u.searchParams.set("label", label);
    return u.toString();
  }, [address, amount, label, origin]);

  const ready = !!address && !!amount;

  async function copy() {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError("Could not copy — try selecting the link manually or use HTTPS.");
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 lg:py-16">
        <div className="mb-8 flex flex-col gap-4">
          <Badge className="w-fit gap-1.5 rounded-full bg-foreground text-background hover:bg-foreground">
            <QrCode className="h-3.5 w-3.5" /> For merchants & freelancers
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Get paid in <span className="rounded-xl bg-sun px-2 py-1">USDC</span>, from anywhere.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Set the price, share a QR or link. Customers pay with whatever they hold — you receive
            USDC on Solana.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-3xl border-2 border-foreground/5 shadow-soft">
            <CardHeader>
              <CardTitle className="font-display text-2xl">Payment request</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Your Solana address</Label>
                <div className="mt-1.5 flex gap-2">
                  <Input
                    placeholder="Paste or connect wallet"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-12 rounded-xl bg-white font-mono text-sm"
                  />
                </div>
                <div className="mt-2">
                  <SolanaConnectButton />
                </div>
              </div>

              <div>
                <Label>Amount (USDC)</Label>
                <div className="relative mt-1.5">
                  <Input
                    type="number"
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

              <div>
                <Label>Description (optional)</Label>
                <Input
                  placeholder="Invoice #1024 — Logo design"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="mt-1.5 h-12 rounded-xl bg-white"
                />
              </div>

              <Separator />

              <div>
                <Label>Shareable link</Label>
                <div className="mt-1.5 flex gap-2">
                  <Input
                    readOnly
                    value={link || "Fill the form to generate"}
                    className="h-12 rounded-xl bg-secondary/40 font-mono text-xs"
                  />
                  <Button
                    type="button"
                    onClick={() => void copy()}
                    disabled={!ready}
                    className="h-12 rounded-xl bg-foreground text-background hover:bg-foreground/90"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                {copyError && <p className="mt-1.5 text-sm text-destructive">{copyError}</p>}
              </div>

              {ready && (
                <Link
                  to={`/?to=${encodeURIComponent(address)}&amount=${encodeURIComponent(amount)}${label ? `&label=${encodeURIComponent(label)}` : ""}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline underline-offset-4"
                >
                  Open as a payer <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-2 border-foreground/5 shadow-soft">
            <CardHeader>
              <CardTitle className="font-display text-2xl">Scan to pay</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4">
                <div className="rounded-3xl bg-sun p-5 shadow-soft">
                  <div className="rounded-2xl bg-white p-4">
                    {ready ? (
                      <QRCode value={link} size={232} fgColor="#1a1a1a" bgColor="#ffffff" />
                    ) : (
                      <div className="grid h-[232px] w-[232px] place-items-center text-center text-sm text-muted-foreground">
                        Enter address &<br />
                        amount to generate QR
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-center">
                  <p className="font-display text-3xl font-bold">
                    {amount ? `${Number(amount).toLocaleString()} USDC` : "—"}
                  </p>
                  {label && <p className="mt-1 text-sm text-muted-foreground">{label}</p>}
                  {address && (
                    <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
                      {address.slice(0, 8)}…{address.slice(-8)}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
