export default function PredictionCard(){
  return(
    <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 
      transition-all duration-300 
      hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10 
      hover:border-purple-500/40">

      <h3 className="text-gray-400">AI Prediction</h3>

      <p className="mt-3 text-purple-300 transition group-hover:text-purple-400">
        Next month expected expense: ₹18,200 🔮
      </p>

      <p className="text-sm text-gray-500 mt-2">AI Forecast Model</p>

      <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-purple-500/0 via-purple-500/40 to-purple-500/0 opacity-0 group-hover:opacity-100 transition"/>
    </div>
  )
}
