export default function ExpenseCard(){
  return(
    <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 
      transition-all duration-300 
      hover:-translate-y-2 hover:shadow-xl hover:shadow-red-500/10 
      hover:border-red-500/40">

      <h3 className="text-gray-400">Top Expense</h3>

      <p className="mt-3 text-red-300 transition group-hover:text-red-400">
        Food & Dining: ₹6,400 🍕
      </p>

      <p className="text-sm text-gray-500 mt-2">This month</p>

      <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-red-500/0 via-red-500/40 to-red-500/0 opacity-0 group-hover:opacity-100 transition"/>
    </div>
  )
}
