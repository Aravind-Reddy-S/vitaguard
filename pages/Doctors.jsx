import { useState } from "react"
import Navbar from "../components/Navbar"

function Doctors() {

  const [doctor, setDoctor] = useState(null)

  const recommendDoctor = (symptom) => {

    const doctors = {
      chest: {
        name: "Dr. Rajesh Kumar",
        specialization: "Cardiologist",
        hospital: "Apollo Hospital"
      },

      brain: {
        name: "Dr. Priya Sharma",
        specialization: "Neurologist",
        hospital: "Yashoda Hospital"
      },

      skin: {
        name: "Dr. Arjun Reddy",
        specialization: "Dermatologist",
        hospital: "Care Hospitals"
      }
    }

    setDoctor(doctors[symptom])
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-5xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-10">
          Intelligent Doctor Recommendation
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Select Symptoms
            </h2>

            <div className="space-y-4">

              <button
                onClick={() => recommendDoctor("chest")}
                className="w-full bg-slate-800 hover:bg-slate-700 rounded-xl p-4 text-left"
              >
                Chest Pain
              </button>

              <button
                onClick={() => recommendDoctor("brain")}
                className="w-full bg-slate-800 hover:bg-slate-700 rounded-xl p-4 text-left"
              >
                Headache / Brain Symptoms
              </button>

              <button
                onClick={() => recommendDoctor("skin")}
                className="w-full bg-slate-800 hover:bg-slate-700 rounded-xl p-4 text-left"
              >
                Skin Allergy
              </button>

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Recommended Specialist
            </h2>

            {doctor ? (
              <div className="space-y-6">

                <div className="bg-slate-800 rounded-xl p-6">

                  <h2 className="text-3xl font-bold text-white">
                    {doctor.name}
                  </h2>

                  <p className="text-cyan-400 mt-3 text-xl">
                    {doctor.specialization}
                  </p>

                  <p className="text-slate-400 mt-2">
                    {doctor.hospital}
                  </p>

                </div>

              </div>
            ) : (
              <p className="text-slate-400">
                No doctor recommendation yet.
              </p>
            )}

          </div>

        </div>

      </div>

    </div>
  )
}

export default Doctors