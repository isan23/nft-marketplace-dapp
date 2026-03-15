import { useState } from 'react'
import { ethers } from 'ethers'
import { useRouter } from 'next/router'
import Web3Modal from 'web3modal'
import web3 from 'web3'

import { nftaddress, nftmarketaddress } from '../config'

import NFT from '../artifacts/contracts/NFT.sol/NFT.json'
import Market from '../artifacts/contracts/NFTMarket.sol/NFTMarket.json'

export default function CreateItem(){

const images=[
"/nft1.jpg",
"/nft2.jpg",
"/nft3.jpg",
"/nft4.jpg",
"/nft5.jpg",
"/nft6.png"
]

const [preview,setPreview]=useState("/nft1.jpg")

const [formInput,updateFormInput]=useState({
price:'',
name:'',
description:''
})

const [minting,setMinting]=useState(false)

const router = useRouter()


/* -------------------------
CREATE SALE ON BLOCKCHAIN
--------------------------*/

async function createSale(url){

try{

setMinting(true)

const web3Modal = new Web3Modal()
const connection = await web3Modal.connect()

const provider = new ethers.providers.Web3Provider(connection)
const signer = provider.getSigner()

const price = web3.utils.toWei(formInput.price,'ether')

let contract = new ethers.Contract(nftaddress,NFT.abi,signer)

let transaction = await contract.createToken(url)
let tx = await transaction.wait()

let event = tx.events[0]
let value = event.args[2]
let tokenId = value.toNumber()

contract = new ethers.Contract(nftmarketaddress,Market.abi,signer)

transaction = await contract.createMarketItem(
nftaddress,
tokenId,
price
)

await transaction.wait()

alert("NFT Minted Successfully!")

router.push('/')

}catch(err){

console.log(err)
alert("Minting failed")

}finally{

setMinting(false)

}

}


/* -------------------------
CREATE NFT METADATA
--------------------------*/

async function createMarket(){

const {name,description,price} = formInput

if(!name || !description || !price){

alert("Please fill all fields")
return

}

const randomImage = images[Math.floor(Math.random()*images.length)]

setPreview(randomImage)

const metadata={
name,
description,
image:randomImage
}

const url="data:application/json;base64,"+btoa(JSON.stringify(metadata))

await createSale(url)

}


/* -------------------------
UI
--------------------------*/

return(

<div className="flex justify-center items-center py-32">

<div className="bg-black/50 backdrop-blur-xl p-10 rounded-xl w-[600px] border border-gray-800">

<h1 className="text-3xl font-bold mb-6 text-center">
Mint New NFT
</h1>

{/* NFT PREVIEW */}

<img
src={preview}
className="rounded-lg mb-6 h-72 w-full object-cover"
/>


{/* NFT NAME */}

<input
placeholder="NFT Name"
className="mt-4 border border-gray-700 bg-gray-900 text-white p-3 rounded w-full"
onChange={e=>updateFormInput({...formInput,name:e.target.value})}
/>


{/* DESCRIPTION */}

<textarea
placeholder="NFT Description"
className="mt-4 border border-gray-700 bg-gray-900 text-white p-3 rounded w-full"
onChange={e=>updateFormInput({...formInput,description:e.target.value})}
/>


{/* PRICE */}

<input
placeholder="Price in ETH"
className="mt-4 border border-gray-700 bg-gray-900 text-white p-3 rounded w-full"
onChange={e=>updateFormInput({...formInput,price:e.target.value})}
/>


{/* BUTTON */}

<button
onClick={createMarket}
disabled={minting}
className="mt-6 bg-purple-600 py-3 rounded w-full hover:bg-purple-700 disabled:opacity-50"
>
{minting ? "Minting NFT..." : "Mint NFT"}
</button>

</div>

</div>

)

}