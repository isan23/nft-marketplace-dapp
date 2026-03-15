export default function NFTModal({ nft, buyNft, close }) {

  return (

    <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">

      <div className="bg-gray-900 p-8 rounded-xl max-w-xl">

        <img
          src={nft.image}
          className="rounded-lg mb-6"
        />

        <h2 className="text-2xl font-bold">
          {nft.name}
        </h2>

        <p className="text-gray-400 mt-2">
          {nft.description}
        </p>

        <p className="text-xl mt-4">
          Price: {nft.price} ETH
        </p>

        <div className="flex gap-4 mt-6">

          <button
            onClick={() => buyNft(nft)}
            className="bg-purple-600 px-6 py-2 rounded"
          >
            Buy NFT
          </button>

          <button
            onClick={close}
            className="bg-gray-700 px-6 py-2 rounded"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  )
}