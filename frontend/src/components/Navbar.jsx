import { Link } from "react-router-dom"

function Navbar() {
  return (
    //change the color later
    <nav className="flex justify-between items-center p-5 bg-gray-800 text-white">


      <h1 className="text-2xl font-bold text-green-400">
        CodeTrack AI
      </h1>

      <div className="flex gap-6 color-white text-lg">

        <Link to="/">
          Home
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/profile">
          Profile
        </Link>

      </div>
    </nav>
  )
}

export default Navbar