import { createBudget } from "../../api/budget"
import { useState, useContext } from "react"
import { RefreshContext } from "../../context/RefreshContext"

export default function BudgetModal({ open, setOpen }) {

  const { setRefresh } = useContext(RefreshContext)

  const [form, setForm] = useState({
    category: "",
    limit: ""
  })

  const handleSubmit = async () => {
    try {

      await createBudget(form)

      setOpen(false)

      setRefresh(prev => !prev) // 🔥 auto refresh

    } catch (err) {
      console.log(err)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-gray-900 p-6 rounded-xl w-80">

        <h2 className="text-lg mb-4">Set Budget</h2>

        <input
          placeholder="Category"
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          onChange={e => setForm({ ...form, category: e.target.value })}
        />

        <input
          placeholder="Limit"
          type="number"
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          onChange={e => setForm({ ...form, limit: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 px-4 py-2 rounded w-full"
        >
          Save Budget
        </button>

      </div>

    </div>
  )
}