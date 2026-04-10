export default function IncomeCard({ income, onDelete }) {

  return (
    <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex justify-between items-center">

      <div>
        <h3 className="font-semibold text-white">
          {income.source}
        </h3>

        <p className="text-gray-400 text-sm">
          ₹{income.amount}
        </p>

        <p className="text-xs text-gray-500">
          {new Date(income.date).toLocaleDateString()}
        </p>
      </div>

      <button
        onClick={()=>onDelete(income._id)}
        className="text-red-400 hover:text-red-300"
      >
        🗑️
      </button>

    </div>
  )
}