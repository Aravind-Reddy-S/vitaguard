import Navbar from "../components/Navbar"

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      
      <Navbar />

      <div className="p-8">

        <h1 className="text-4xl font-bold mb-8">
          ICU Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-slate-400 text-sm">
              Total Patients
            </h2>

            <p className="text-4xl font-bold mt-4 text-cyan-400">
              248
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-slate-400 text-sm">
              High Risk Patients
            </h2>

            <p className="text-4xl font-bold mt-4 text-red-400">
              32
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-slate-400 text-sm">
              ICU Alerts
            </h2>

            <p className="text-4xl font-bold mt-4 text-yellow-400">
              12
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-slate-400 text-sm">
              Doctors Available
            </h2>

            <p className="text-4xl font-bold mt-4 text-green-400">
              18
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
    
    <h2 className="text-2xl font-bold mb-6 text-cyan-400">
      Recent Critical Alerts
    </h2>

    <div className="space-y-4">

      <div className="bg-slate-800 rounded-xl p-4">
        <p className="font-semibold text-red-400">
          Patient #1024
        </p>

        <p className="text-slate-400">
          Mortality Risk: 91%
        </p>
      </div>

      <div className="bg-slate-800 rounded-xl p-4">
        <p className="font-semibold text-yellow-400">
          Patient #1008
        </p>

        <p className="text-slate-400">
          ICU Attention Required
        </p>
      </div>

    </div>

  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

    <h2 className="text-2xl font-bold mb-6 text-cyan-400">
      System Status
    </h2>

    <div className="space-y-4">

      <div className="flex justify-between bg-slate-800 p-4 rounded-xl">
        <span>Prediction Engine</span>
        <span className="text-green-400">
          Active
        </span>
      </div>

      <div className="flex justify-between bg-slate-800 p-4 rounded-xl">
        <span>Doctor Recommendation</span>
        <span className="text-green-400">
          Running
        </span>
      </div>

      <div className="flex justify-between bg-slate-800 p-4 rounded-xl">
        <span>Federated Nodes</span>
        <span className="text-cyan-400">
          4 Connected
        </span>
      </div>

    </div>

  </div>

</div>

        </div>

      </div>

    </div>
    
  )
}

export default Dashboard