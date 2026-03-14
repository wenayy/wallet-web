import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import {React, useState, useEffect} from 'react'
 

function Airdrop() {
    // useWallet hook provides the access to the wallet instane or variable
     // because i wrapped the Airdrop component inside the WalletProvider in App.jsx
    // so now i can use the useWallet hook to get the wallet instance
    // and then i can use the wallet instance to get the public key and send airdrop
    // also i can use the wallet instance to connect and disconnect the wallet
    // and also i can use the wallet instance to get the balance of the wallet
    // and also i can use the wallet instance to send transactions
    // and also i can use the wallet instance to sign transactions
    const{ wallet }=useWallet();
    const { connection } = useConnection();
    const[bal, setBalance] = useState(0);
    const [input,setInput]=useState("")

    

 
    const fetchbalance=async()=>{
const lamports=await connection.getBalance(wallet.publicKey);
setBalance(lamports/1000000000); // convert lamports to SOL
    }
    useEffect(()=>{
        fetchbalance();
    }, [wallet.publicKey]);
    async function sendAirdrop() {
    try {
        if (!wallet.publicKey) {
            alert("Connect your wallet first!");
            return;
        }
        const sig = await connection.requestAirdrop(
            wallet.publicKey,
            parseInt(input) * 1000000000 // 1 SOL
        );
        
        
        alert("Airdrop successful!");
    } catch (err) {
        console.error("Airdrop failed:", err);
        alert("Airdrop failed. Check console for details.");
    }
}
 

    
    
  return (
    <div  >
        <input type="text"  onChange= {(e)=>{
            setInput(e.target.value);
        }} className='border-2 border-gray-300 rounded-lg px-4 py-2' placeholder='Enter amount in SOL' >
        </input>

         <button onClick={sendAirdrop}> send Airdrop</button>

         { <div className='py-4 my-8 px-4 rounded-lg hover:text-red-800'>
            public key: <b>{wallet.publicKey?wallet.publicKey.toString() : "not connected"}</b>
             
         </div> }
         <button onClick={fetchbalance} className='bg-blue-500 text-white px-4 py-2 rounded-lg'>
            Get balance
         </button>
         <div>
            Balance : {bal}  SOL;
                </div>

    </div>
  )
}

export default Airdrop