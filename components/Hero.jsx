function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 px-8">

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-2xl font-bold mb-4">
          Mortality Prediction
        </h2>

        <p className="text-slate-400">
          Predict patient mortality risk using AI-powered
          clinical decision models.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-2xl font-bold mb-4">
          Explainable AI
        </h2>

        <p className="text-slate-400">
          Understand why predictions happen using transparent
          AI explanations and risk factors.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-2xl font-bold mb-4">
          Doctor Recommendation
        </h2>

        <p className="text-slate-400">
          Recommend specialists intelligently based on patient
          symptoms and clinical conditions.
        </p>
      </div>

    </section>
  )
}

export default Hero