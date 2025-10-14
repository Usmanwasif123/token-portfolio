import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css"; // ✅ Tailwind import
import "@rainbow-me/rainbowkit/styles.css";
import * as EventEmitter3 from 'eventemitter3';
(window as any).EventEmitter3 = EventEmitter3;


import {
  RainbowKitProvider,
  getDefaultConfig,
} from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { mainnet } from "wagmi/chains";
import { Provider } from "react-redux";
import  store from "./redux/store"; // ✅ your Redux store file

const queryClient = new QueryClient();

const config = getDefaultConfig({
  appName: "Token Portfolio",
  projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID, // Replace with your WC project ID
  chains: [mainnet],
  ssr: false,
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}> {/* ✅ Wrap everything inside Provider */}
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider>
            <App />
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </Provider>
  </React.StrictMode>
);
