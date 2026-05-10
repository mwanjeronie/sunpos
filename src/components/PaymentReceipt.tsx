import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Token } from "@lifi/types";
import { CheckCircle2, AlertCircle, ExternalLink, Copy, Loader2 } from "lucide-react";
import { useState } from "react";

type ProcessLike = {
  type?: string;
  status?: string;
  message?: string;
  txHash?: string;
  txLink?: string;
  chainId?: number;
};

type StepLike = {
  tool?: string;
  toolDetails?: { name?: string };
  action?: { fromChainId?: number; toChainId?: number; fromToken?: Token; toToken?: Token };
  execution?: { status?: string; process?: ProcessLike[] };
};

export type ReceiptData = {
  status: "success" | "error" | "executing";
  message: string;
  steps?: StepLike[];
  recipient?: string;
  amount?: string;
};

const EXPLORERS: Record<number, (h: string) => string> = {
  1: (h) => `https://etherscan.io/tx/${h}`,
  10: (h) => `https://optimistic.etherscan.io/tx/${h}`,
  56: (h) => `https://bscscan.com/tx/${h}`,
  137: (h) => `https://polygonscan.com/tx/${h}`,
  8453: (h) => `https://basescan.org/tx/${h}`,
  42161: (h) => `https://arbiscan.io/tx/${h}`,
  1151111081099710: (h) => `https://solscan.io/tx/${h}`,
};

function explorerUrl(chainId: number | undefined, hash: string, fallback?: string) {
  if (fallback) return fallback;
  if (chainId && EXPLORERS[chainId]) return EXPLORERS[chainId](hash);
  return `https://scan.li.fi/tx/${hash}`;
}

export function PaymentReceipt({ data, onClose }: { data: ReceiptData; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const allProcesses: { step: StepLike; proc: ProcessLike }[] = [];
  data.steps?.forEach((s) =>
    s.execution?.process?.forEach((p) => allProcesses.push({ step: s, proc: p })),
  );
  const txs = allProcesses.filter((p) => p.proc.txHash);

  const isSuccess = data.status === "success";
  const isError = data.status === "error";

  function copy(v: string) {
    navigator.clipboard.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <Card className="rounded-3xl border-2 border-foreground/5 shadow-soft">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-12 w-12 place-items-center rounded-2xl ${
              isSuccess
                ? "bg-emerald-500/15 text-emerald-700"
                : isError
                  ? "bg-destructive/15 text-destructive"
                  : "bg-sun text-foreground"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="h-6 w-6" />
            ) : isError ? (
              <AlertCircle className="h-6 w-6" />
            ) : (
              <Loader2 className="h-6 w-6 animate-spin" />
            )}
          </span>
          <div>
            <CardTitle className="font-display text-2xl">
              {isSuccess ? "Payment delivered" : isError ? "Payment failed" : "Payment in progress"}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{data.message}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.amount && data.recipient && (
          <div className="rounded-xl border border-border bg-secondary/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-semibold">{data.amount} USDC</span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-muted-foreground">To</span>
              <button
                onClick={() => copy(data.recipient!)}
                className="flex items-center gap-1.5 truncate font-mono text-xs hover:text-foreground"
                title={data.recipient}
              >
                <span className="truncate">{data.recipient}</span>
                <Copy className="h-3 w-3 shrink-0" />
              </button>
            </div>
          </div>
        )}

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Route status</h3>
            {data.steps && data.steps.length > 0 && (
              <Badge variant="secondary" className="rounded-full text-xs">
                {data.steps.length} step{data.steps.length > 1 ? "s" : ""}
              </Badge>
            )}
          </div>
          <ol className="space-y-2">
            {allProcesses.length === 0 && (
              <li className="rounded-xl border border-dashed border-border p-3 text-sm text-muted-foreground">
                No on-chain activity yet.
              </li>
            )}
            {allProcesses.map(({ step, proc }, i) => {
              const ok = proc.status === "DONE";
              const failed = proc.status === "FAILED" || proc.status === "CANCELLED";
              const chainId = proc.chainId ?? step.action?.fromChainId;
              return (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border bg-white/70 p-3"
                >
                  <span
                    className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                      ok ? "bg-emerald-500" : failed ? "bg-destructive" : "bg-sun"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold">
                        {proc.type ?? "step"}{" "}
                        <span className="text-muted-foreground">
                          via {step.toolDetails?.name ?? step.tool}
                        </span>
                      </p>
                      <Badge
                        variant={ok ? "default" : failed ? "destructive" : "secondary"}
                        className="rounded-full text-[10px] uppercase"
                      >
                        {proc.status ?? "pending"}
                      </Badge>
                    </div>
                    {proc.message && (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {proc.message}
                      </p>
                    )}
                    {proc.txHash && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <a
                          href={explorerUrl(chainId, proc.txHash, proc.txLink)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 font-mono text-xs text-foreground underline underline-offset-2 hover:opacity-80"
                        >
                          {proc.txHash.slice(0, 8)}…{proc.txHash.slice(-6)}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          onClick={() => copy(proc.txHash!)}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          {copied === proc.txHash ? "copied" : <Copy className="h-3 w-3" />}
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {txs.length > 0 && (
          <a
            href={`https://scan.li.fi/tx/${txs[0].proc.txHash}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white/60 py-2.5 text-sm font-medium hover:bg-secondary/40"
          >
            View full route on LI.FI Explorer <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        <Button
          onClick={onClose}
          className="h-12 w-full rounded-xl bg-foreground text-background hover:bg-foreground/90"
        >
          New payment
        </Button>
      </CardContent>
    </Card>
  );
}
