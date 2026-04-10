export default function BalanceCard(){
  return(
    <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 
      transition-all duration-300 
      hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/10 
      hover:border-green-500/40">

      <h3 className="text-gray-400">Total Balance</h3>

      <p className="text-3xl font-bold text-green-400 mt-2 transition-all duration-300 group-hover:scale-105">
        ₹42,500
      </p>

      <p className="text-sm text-gray-500 mt-1">Updated today</p>

      {/* Glow line */}
      <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-green-500/0 via-green-500/40 to-green-500/0 opacity-0 group-hover:opacity-100 transition"/>
    </div>
  )
}
