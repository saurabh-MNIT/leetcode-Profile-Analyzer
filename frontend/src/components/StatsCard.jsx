function StatsCard({ title, value }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg">

      <h2 className="text-zinc-400 text-lg">
        {title}
      </h2>

      <p className="text-4xl font-bold mt-3 text-green-400">
        {value}
      </p>

    </div>
  )
}

export default StatsCard