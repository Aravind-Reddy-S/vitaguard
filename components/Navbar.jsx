import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800 px-8 py-4 flex items-center justify-between">
      
      <div>
        <h1 className="text-2xl font-bold text-cyan-400">
          VitaGuard AI
        </h1>
      </div>

      <div className="flex gap-6 text-slate-300 font-medium">
        <Link to="/" className="hover:text-cyan-400 transition">
          Home
        </Link>

        <Link to="/dashboard" className="hover:text-cyan-400 transition">
          Dashboard
        </Link>

        <Link to="/prediction" className="hover:text-cyan-400 transition">
          Prediction
        </Link>

        <Link to="/doctors" className="hover:text-cyan-400 transition">
          Doctors
        </Link>

        <Link to="/login" className="hover:text-cyan-400 transition">
          Login
        </Link>
      </div>
    </nav>
  )
}

export default Navbar