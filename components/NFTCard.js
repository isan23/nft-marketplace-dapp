import { useState } from "react"
import NFTModal from "./NFTModal"

export default function NFTCard({ nft, buyNft }) {

  const [open, setOpen] = useState(false)

  return (

    <>
      <div
        className="bg-black/60 backdrop-blur-xl rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-2xl transition cursor-pointer"
        onClick={() => setOpen(true)}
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
            {nft.price} ETH
          </p>

        </div>

      </div>

      {open && (
        <NFTModal
          nft={nft}
          buyNft={buyNft}
          close={() => setOpen(false)}
        />
      )}
    </>
  )
}