import '../styles/globals.css'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function MyApp({ Component, pageProps }) {

const [wallet,setWallet] = useState("Connect Wallet")
const [network,setNetwork] = useState("")


/* -------------------------
CONNECT WALLET
--------------------------*/

async function connectWallet(){

try{

if(!window.ethereum){

alert("Please install MetaMask")
return

}

const accounts = await window.ethereum.request({
method:'eth_requestAccounts'
})

const addr = accounts[0]

setWallet(addr.slice(0,6)+"..."+addr.slice(-4))

const chainId = await window.ethereum.request({method:'eth_chainId'})

if(chainId !== "0x539"){ 
setNetwork("Wrong Network")
}else{
setNetwork("Localhost")
}

}catch(err){

console.log(err)

}

}


/* -------------------------
AUTO CONNECT IF WALLET EXISTS
--------------------------*/

useEffect(()=>{

async function checkConnection(){

if(window.ethereum && window.ethereum.selectedAddress){

const addr = window.ethereum.selectedAddress

setWallet(addr.slice(0,6)+"..."+addr.slice(-4))

const chainId = await window.ethereum.request({method:'eth_chainId'})

if(chainId !== "0x539"){
setNetwork("Wrong Network")
}else{
setNetwork("Localhost")
}

}

}

checkConnection()

},[])


/* -------------------------
UI
--------------------------*/

return (

<div className="min-h-screen bg-gradient-to-br from-black via-indigo-900 to-purple-900 text-white">

{/* NAVBAR */}

<nav className="flex justify-between items-center px-12 py-6 backdrop-blur-lg bg-black/40 border-b border-gray-800">

<h1 className="text-2xl font-bold tracking-wide text-purple-400">
NFTVerse
</h1>

<div className="flex gap-8 text-lg items-center">

<Link href="/">
<a className="hover:text-purple-400 transition">
Marketplace
</a>
</Link>

<Link href="/create-item">
<a className="hover:text-purple-400 transition">
Mint NFT
</a>
</Link>

<Link href="/my-nfts">
<a className="hover:text-purple-400 transition">
My Collection
</a>
</Link>

<button
onClick={connectWallet}
className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700 transition"
>
{wallet}
</button>

</div>

</nav>


{/* NETWORK WARNING */}

{network === "Wrong Network" && (

<div className="bg-red-600 text-center py-2 text-sm">
Please switch MetaMask network to Localhost (Hardhat)
</div>

)}


{/* PAGE */}

<Component {...pageProps} />


{/* FOOTER */}

<footer className="text-center py-10 text-gray-400 border-t border-gray-800 mt-20">

<p>NFTVerse Marketplace • Ethereum Blockchain</p>

<p className="text-sm mt-2">
Built with Solidity • Hardhat • Next.js • Ethers.js
</p>

</footer>

</div>

)

}