import React, { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';

import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';
import Airdrop from './Airdrop';

function App() {
   

const endpoint = clusterApiUrl('devnet'); // ✅ Native Devnet faucet

    // ✅ Provide a wallet adapter
    const wallets = useMemo(
        () => [new UnsafeBurnerWalletAdapter()],
        []
    );

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                  <div style={{display: 'flex', justifyContent: 'space-between', padding: '5px'}}>
            <WalletMultiButton  /> 
            <WalletDisconnectButton/>
          </div>
                    
                    <Airdrop />
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
}

export default App;
