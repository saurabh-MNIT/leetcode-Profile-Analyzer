import StatsCard from "../components/StatsCard"
import axios from "axios"
import { useEffect, useState } from "react"

function Dashboard() {
  useEffect(() => {
    axios.get("http://localhost:5000/").then(res => {
      console.log(res.data)
    }).catch(err => {
      console.error(err)
    })
  }, [])

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-10">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Solved Questions" value="450" />
        <StatsCard title="Contest Rating" value="1780" />
        <StatsCard title="Current Streak" value="32 Days" />
      </div>
    </div>
  )
}

export default Dashboard