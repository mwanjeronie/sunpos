import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

function short(addr?: string | null) {
  if (!addr) return "";
  return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
}

export function EvmConnectButton() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <Button
        variant="outline"
        onClick={() => disconnect()}
        className="gap-2 rounded-xl border-border bg-white"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        EVM · {short(address)}
      </Button>
    );
  }

  const injected = connectors.find((c) => c.id === "injected") ?? connectors[0];
  return (
    <Button
      onClick={() => injected && connect({ connector: injected })}
      disabled={isPending || !injected}
      className="gap-2 rounded-xl bg-foreground text-background hover:bg-foreground/90"
    >
      <Wallet className="h-4 w-4" />
      Connect EVM
    </Button>
  );
}

export function SolanaConnectButton() {
  return <WalletMultiButton />;
}

export function WalletBar() {
  const { publicKey, connected } = useWallet();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <EvmConnectButton />
      <SolanaConnectButton />
      {connected && publicKey && (
        <span className="rounded-xl border border-border bg-white px-3 py-1.5 text-xs font-mono">
          SOL · {short(publicKey.toBase58())}
        </span>
      )}
    </div>
  );
}
