'use client';
import '@rainbow-me/rainbowkit/styles.css';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { sepolia } from 'wagmi/chains';


const localAnvil = {
	id: 31337,
	name: 'Anvil Local',
	nativeCurrency: {
		decimals: 18,
		name: 'Ether',
		symbol: 'ETH',
	},
	rpcUrls: {
		default: { http: ['http://127.0.0.1:8545'] },
		public: { http: ['http://127.0.0.1:8545'] },
	},
};

const config = getDefaultConfig({
	appName: 'Simple Vault dApp',
	projectId: 'YOUR_PROJECT_ID',
	chains: [sepolia],
	ssr: true,
	});

const queryClient = new QueryClient();

export default function RootLayout({ children }) {
	return (
		<html lang="en">
		<body>
			<WagmiProvider config={config}>
			<QueryClientProvider client={queryClient}>
				<RainbowKitProvider>
				{children}
				</RainbowKitProvider>
			</QueryClientProvider>
			</WagmiProvider>
		</body>
		</html>
	);
}
