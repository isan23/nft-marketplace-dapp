import { ethers } from 'ethers'
import { useState } from 'react'
import web3 from 'web3'
import axios from 'axios'
import Web3Modal from "web3modal"

import { nftmarketaddress, nftaddress } from '../config'

import Market from '../artifacts/contracts/NFTMarket.sol/NFTMarket.json'
import NFT from '../artifacts/contracts/NFT.sol/NFT.json'

export default function MyNFTs() {

  const [nfts, setNfts] = useState([])
  const [loaded, setLoaded] = useState(false)

  async function loadNFTs() {

    const web3Modal = new Web3Modal()

    const connection = await web3Modal.connect()

    const provider = new ethers.providers.Web3Provider(connection)

    const signer = provider.getSigner()

    const marketContract = new ethers.Contract(
      nftmarketaddress,
      Market.abi,
      signer
    )

    const tokenContract = new ethers.Contract(
      nftaddress,
      NFT.abi,
      provider
    )

    const data = await marketContract.fetchMyNFTs()

    const items = await Promise.all(
      data.map(async i => {

        const tokenUri = await tokenContract.tokenURI(i.tokenId)

        const meta = await axios.get(tokenUri)

        let price = web3.utils.fromWei(i.price.toString(), 'ether')

        return {
          price: Number(price),
          tokenId: i.tokenId.toNumber(),
          image: meta.data.image,
          name: meta.data.name
        }

      })
    )

    setNfts(items)
    setLoaded(true)

  }

  /* Portfolio Statistics */

  const totalNFTs = nfts.length

  const totalValue = nfts.reduce(
    (acc, nft) => acc + nft.price,
    0
  )

  const avgPrice =
    totalNFTs > 0 ? (totalValue / totalNFTs).toFixed(2) : 0

  return (

    <div className="py-20">

      {/* PAGE TITLE */}

      <div className="text-center mb-10">

        <h1 className="text-4xl font-bold">
          My NFT Portfolio
        </h1>

        <button
          onClick={loadNFTs}
          className="mt-6 bg-purple-600 px-6 py-3 rounded hover:bg-purple-700"
        >
          Load My NFTs
        </button>

      </div>

      {/* PORTFOLIO STATS */}

      {loaded && (

        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center mb-12">

          <div className="bg-black/60 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">
              {totalNFTs}
            </h2>
            <p className="text-gray-400">NFTs Owned</p>
          </div>

          <div className="bg-black/60 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">
              {totalValue.toFixed(2)} ETH
            </h2>
            <p className="text-gray-400">Portfolio Value</p>
          </div>

          <div className="bg-black/60 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">
              {avgPrice} ETH
            </h2>
            <p className="text-gray-400">Average Price</p>
          </div>

        </div>

      )}

      {/* NFT GRID */}

      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-10">

        {nfts.map((nft, i) => (

          <div
            key={i}
            className="bg-black/60 backdrop-blur-xl rounded-xl overflow-hidden hover:scale-105 transition shadow-lg"
          >

            <img
              src={nft.image}
              className="h-64 w-full object-cover"
            />

            <div className="p-4">

              <h2 className="text-xl font-bold">
                {nft.name}
              </h2>

              <p className="text-gray-400 mt-2">
                Purchased for {nft.price} ETH
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}