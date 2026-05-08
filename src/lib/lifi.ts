import { createConfig, EVM, Solana, getQuote, getStatus, ChainType } from "@lifi/sdk";

let initialized = false;

export function ensureLifi() {
  if (initialized) return;
  createConfig({
    integrator: "sunpos-lovable",
    // EVM/Solana providers are wired by wallet-management or runtime providers.
    // Here we register lightweight providers; signing happens via wallets at execution time.
    providers: [EVM(), Solana()],
  });
  initialized = true;
}

export { getQuote, getStatus, ChainType };
