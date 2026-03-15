import { ethers } from 'ethers'
import { useEffect, useState } from 'react'
import web3 from 'web3'
import axios from 'axios'
import Web3Modal from "web3modal"

import { nftaddress, nftmarketaddress } from '../config'

import NFT from '../artifacts/contracts/NFT.sol/NFT.json'
import Market from '../artifacts/contracts/NFTMarket.sol/NFTMarket.json'

export default function Home(){

const [nfts,setNfts]=useState([])
const [loaded,setLoaded]=useState(false)
const [search,setSearch]=useState("")
const [buying,setBuying]=useState(false)
const [selectedNFT,setSelectedNFT]=useState(null)

useEffect(()=>{

loadNFTs()

},[])

async function loadNFTs(){

try{

const provider = new ethers.providers.JsonRpcProvider()

const tokenContract = new ethers.Contract(nftaddress,NFT.abi,provider)
const marketContract = new ethers.Contract(nftmarketaddress,Market.abi,provider)

const data = await marketContract.fetchMarketItems()

const items = await Promise.all(data.map(async i=>{

const tokenUri = await tokenContract.tokenURI(i.tokenId)
const meta = await axios.get(tokenUri)

let price = web3.utils.fromWei(i.price.toString(),'ether')

return{
price,
tokenId:i.tokenId.toNumber(),
image:meta.data.image,
name:meta.data.name,
description:meta.data.description
}

}))

setNfts(items)
setLoaded(true)

}catch(err){

console.log(err)
alert("Failed to load NFTs")

}

}

async function buyNft(nft){

try{

setBuying(true)

const web3Modal = new Web3Modal()
const connection = await web3Modal.connect()

const provider = new ethers.providers.Web3Provider(connection)
const signer = provider.getSigner()

const contract = new ethers.Contract(nftmarketaddress,Market.abi,signer)

const price = web3.utils.toWei(nft.price.toString(),'ether')

const transaction = await contract.createMarketSale(
nftaddress,
nft.tokenId,
{value:price}
)

await transaction.wait()

alert("NFT Purchased Successfully")

loadNFTs()

}catch(err){

alert("Transaction failed")

}finally{

setBuying(false)

}

}

if(!loaded) return <p className="text-center mt-20 text-white">Loading NFTs...</p>

const filteredNFTs = nfts.filter(nft =>
nft.name.toLowerCase().includes(search.toLowerCase())
)

const totalNFTs = nfts.length

return(

<div className="max-w-7xl mx-auto px-6">

{/* HERO */}

<div className="text-center py-20">

<h1 className="text-6xl font-extrabold text-white">
Discover Rare NFTs
</h1>

<p className="text-gray-300 mt-6 text-xl">
Buy, sell and collect digital assets on Ethereum
</p>

</div>


{/* MARKET STATS */}

<div className="grid grid-cols-3 gap-6 text-center mb-20">

<div className="bg-black/60 p-6 rounded-xl">
<h2 className="text-3xl font-bold">{totalNFTs}</h2>
<p className="text-gray-400">Listed NFTs</p>
</div>

<div className="bg-black/60 p-6 rounded-xl">
<h2 className="text-3xl font-bold">{filteredNFTs.length}</h2>
<p className="text-gray-400">Search Results</p>
</div>

<div className="bg-black/60 p-6 rounded-xl">
<h2 className="text-3xl font-bold">ETH</h2>
<p className="text-gray-400">Marketplace Currency</p>
</div>

</div>


{/* FEATURED NFTs */}

<h2 className="text-3xl font-bold text-white mb-8">
Featured NFTs
</h2>

<div className="grid grid-cols-3 gap-6 mb-16">

<img src="/nft1.jpg" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>
<img src="/nft2.jpg" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>
<img src="/nft3.jpg" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>
<img src="/nft4.jpg" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>
<img src="/nft5.jpg" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>
<img src="/nft6.png" className="h-64 w-full object-cover rounded-xl hover:scale-105 transition"/>

</div>


{/* SEARCH */}

<input
placeholder="Search NFTs"
className="p-3 mb-12 rounded bg-gray-900 text-white w-full"
onChange={(e)=>setSearch(e.target.value)}
/>


{/* MARKETPLACE */}

<h2 className="text-3xl font-bold text-white mb-10">
Marketplace
</h2>

<div className="grid grid-cols-3 gap-10 pb-32">

{filteredNFTs.map((nft,i)=>(

<div
key={i}
className="bg-black/60 backdrop-blur-xl rounded-xl overflow-hidden hover:scale-105 transition shadow-lg cursor-pointer"
onClick={()=>setSelectedNFT(nft)}
>

<img
src={nft.image}
className="h-64 w-full object-cover"
/>

<div className="p-6">

<h2 className="text-2xl font-bold text-white">
{nft.name}
</h2>

<p className="text-gray-400 mt-2">
{nft.description}
</p>

<div className="flex justify-between items-center mt-6">

<p className="text-xl font-semibold text-white">
{nft.price} ETH
</p>

<button
onClick={(e)=>{e.stopPropagation();buyNft(nft)}}
className="bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700"
>
{buying ? "Processing..." : "Buy NFT"}
</button>

</div>

</div>

</div>

))}

</div>


{/* NFT MODAL */}

{selectedNFT && (

<div className="fixed inset-0 bg-black/80 flex items-center justify-center">

<div className="bg-gray-900 p-8 rounded-xl w-[500px]">

<img src={selectedNFT.image} className="rounded-xl mb-6"/>

<h2 className="text-2xl font-bold">{selectedNFT.name}</h2>

<p className="text-gray-400 mt-2">{selectedNFT.description}</p>

<p className="text-xl mt-4">{selectedNFT.price} ETH</p>

<button
className="mt-6 bg-purple-600 px-6 py-2 rounded"
onClick={()=>setSelectedNFT(null)}
>
Close
</button>

</div>

</div>

)}

</div>

)

}