import { useWallet } from '@solana/wallet-adapter-react'
import React from 'react'
function Airdrop() {
    // useWallet hook provides the access to the wallet instane or variable
     // because i wrapped the Airdrop component inside the WalletProvider in App.jsx
    // so now i can use the useWallet hook to get the wallet instance
    // and then i can use the wallet instance to get the public key and send airdrop
    // also i can use the wallet instance to connect and disconnect the wallet
    // and also i can use the wallet instance to get the balance of the wallet
    // and also i can use the wallet instance to send transactions
    // and also i can use the wallet instance to sign transactions
    const wallet =useWallet();
    wallet.p
    
  return (
    <div>
        <input type="text">
        </input>
         <button> send Airdrop</button>

         <div className='py-4 my-8 px-4 bg-gray-100 rounded-lg hover:text-red-500'>
            public key: <b>{wallet.publicKey?wallet.publicKey.toString() : "not connected"}</b>
         </div>
    </div>
  )
}

export default Airdrop