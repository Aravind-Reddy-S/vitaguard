import Navbar from "../components/Navbar"
import Hero from "../components/Hero"

function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      
      <Navbar />

      <div className="flex flex-col items-center justify-center text-center pt-32 px-6">
        
        <h1 className="text-6xl font-bold text-white leading-tight">
          Intelligent ICU
          <span className="text-cyan-400"> Decision Support </span>
          System
        </h1>

        <p className="text-slate-400 text-lg mt-6 max-w-2xl">
          VitaGuard AI helps hospitals predict mortality risk,
          recommend specialists, and support critical healthcare
          decisions using Explainable AI.
        </p>

        <button className="mt-10 bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl text-lg font-semibold">
          Get Started
        </button>

      </div>

      <Hero />

    </div>
  )
}

export default Home