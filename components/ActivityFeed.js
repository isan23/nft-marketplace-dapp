export default function ActivityFeed() {

  const activities = [
    "NFT #12 sold for 2 ETH",
    "User minted Cyber Ape",
    "Rare NFT listed",
    "Pixel Punk sold",
    "NFT #8 minted"
  ]

  return (

    <div className="bg-black/50 p-6 rounded-xl">

      <h2 className="text-xl font-bold mb-4">
        Marketplace Activity
      </h2>

      {activities.map((a, i) => (
        <p key={i} className="text-gray-400 mb-2">
          {a}
        </p>
      ))}

    </div>

  )
}