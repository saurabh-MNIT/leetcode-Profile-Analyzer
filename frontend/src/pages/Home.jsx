import { useState } from "react";
import axios from "axios";


function Home() {
  const [username, setUsername] = useState("")
  const [profile, setProfile] = useState(null)

  const handleAnalyzer = async () => {


    if (!username) {
      alert("Please Enter  Username")
      return
    }
    try {
      const res = await axios.get(
        `http://localhost:5000/profile/${username}`
      )
      setProfile(res.data)
      console.log(res)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">

      <h1 className="text-5xl font-bold mb-5 text-gray-600">
        LeetCode Analytics Platform
      </h1>
      <p className="text-xl text-gray-500">
        Track your coding journey with AI
      </p>
      <input
        type="text"
        placeholder="Enter Your Leetcode Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="mt-4 p-2 rounded-md bg-zinc-900 border-zinc-700 "
      />
      <button
        className="mt-5 bg-green-500 rounded-md px-5 py-2 text-black  font-bold"
        onClick={handleAnalyzer}
      >
        Analyze
      </button>

      {
        profile && (

          <div className="mt-10 bg-zinc-900 p-6 rounded-xl w-[350px]">

            <h2 className=" felx flex-col justify-content items-center text-2xl font-bold mb-4">
              {profile.profile.username}
            </h2>

            <p>
              Ranking: {profile.profile.ranking}
            </p>

            <p>
              Total Solved: {profile.solved.solvedProblem}
            </p>

            <p>
              Easy: {profile.solved.easySolved}
            </p>

            <p>
              Medium: {profile.solved.mediumSolved}
            </p>

            <p>
              Hard: {profile.solved.hardSolved}
            </p>

          </div>

        )
      }



    </div>
  )
}

export default Home;