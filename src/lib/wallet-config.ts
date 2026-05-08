import { http, createConfig } from "wagmi";
import { mainnet, arbitrum, optimism, polygon, base, bsc } from "wagmi/chains";
import { injected, walletConnect, coinbaseWallet } from "wagmi/connectors";

const projectId = "lovable-lifi-pay-demo"; // walletconnect placeholder

export const wagmiConfig = createConfig({
  chains: [mainnet, arbitrum, optimism, polygon, base, bsc],
  connectors: [
    injected({ shimDisconnect: true }),
    coinbaseWallet({ appName: "SunPOS" }),
    walletConnect({ projectId, showQrModal: true }),
  ],
  transports: {
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
    [bsc.id]: http(),
  },
  ssr: true,
});

export const SOLANA_USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8GD4wEGGkZwyTDt1v";
export const SOLANA_CHAIN_ID = 1151111081099710; // LI.FI Solana chainId
