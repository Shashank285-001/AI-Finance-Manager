export default function InsightCard(){
  return(
    <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 
      transition-all duration-300 
      hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 
      hover:border-blue-500/40">

      <h3 className="text-gray-400">AI Insight</h3>

      <p className="mt-3 text-blue-300 transition group-hover:text-blue-400">
        You are spending 18% more on food 🍔
      </p>

      <p className="text-sm text-gray-500 mt-2">AI Recommendation Engine</p>

      <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-blue-500/0 via-blue-500/40 to-blue-500/0 opacity-0 group-hover:opacity-100 transition"/>
    </div>
  )
}
