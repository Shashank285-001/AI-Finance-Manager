import { deleteBudget } from "../../api/budget"

export default function BudgetCard({ budget, spent, onEdit, refresh }) {

  const percent = (spent / budget.limit) * 100

  const getColor = () => {
    if (percent >= 100) return "bg-red-500"
    if (percent >= 80) return "bg-yellow-500"
    return "bg-green-500"
  }

  const handleDelete = async () => {
    if (!window.confirm("Delete this budget?")) return
    await deleteBudget(budget._id)
    refresh()
  }

  return (
    <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-lg hover:shadow-blue-500/10 transition">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          {budget.category}
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(budget)}
            className="text-blue-400 hover:text-blue-300 text-sm"
          >
            ✏️ Edit
          </button>

          <button
            onClick={handleDelete}
            className="text-red-400 hover:text-red-300 text-sm"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {/* Amount */}
      <p className="text-gray-400 text-sm mb-2">
        ₹{spent} / ₹{budget.limit}
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
        <div
          className={`${getColor()} h-3 transition-all duration-500`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>

      {/* Percentage */}
      <p className="text-xs mt-2 text-gray-400">
        {percent.toFixed(1)}% used
      </p>

    </div>
  )
}