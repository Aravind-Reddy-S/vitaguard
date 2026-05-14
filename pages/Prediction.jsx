import { useState } from "react"
import Navbar from "../components/Navbar"

function Prediction() {

  const [risk, setRisk] = useState(null)

  const handlePrediction = () => {

    const randomRisk = Math.floor(Math.random() * 100)

    let level = "Low Risk"

    if (randomRisk > 75) {
      level = "High Risk"
    } else if (randomRisk > 45) {
      level = "Medium Risk"
    }

    setRisk({
      percentage: randomRisk,
      level: level,
      confidence: Math.floor(Math.random() * 10) + 90
    })
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      
      <Navbar />

      <div className="max-w-5xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-10">
          Mortality Prediction
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Patient Details
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Patient Name"
                className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              />

              <input
                type="number"
                placeholder="Age"
                className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              />

              <input
                type="number"
                placeholder="Heart Rate"
                className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              />

              <input
                type="number"
                placeholder="Oxygen Level"
                className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              />

              <button
                onClick={handlePrediction}
                className="w-full bg-cyan-500 hover:bg-cyan-600 transition rounded-xl p-4 font-semibold"
              >
                Predict Risk
              </button>

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Prediction Result
            </h2>

            {risk ? (
              <div className="space-y-6">

                <div>
                  <p className="text-slate-400">
                    Mortality Risk
                  </p>

                  <h1 className="text-6xl font-bold text-red-400 mt-2">
                    {risk.percentage}%
                  </h1>
                </div>

                <div>
                  <p className="text-slate-400">
                    Risk Level
                  </p>

                  <h2 className="text-3xl font-bold text-yellow-400 mt-2">
                    {risk.level}
                  </h2>
                </div>

                <div>
                  <p className="text-slate-400">
                    Model Confidence
                  </p>

                  <h2 className="text-3xl font-bold text-green-400 mt-2">
                    {risk.confidence}%
                  </h2>
                </div>

              </div>
            ) : (
              <p className="text-slate-400">
                No prediction generated yet.
              </p>
            )}

          </div>

        </div>

      </div>

    </div>
  )
}

export default Prediction