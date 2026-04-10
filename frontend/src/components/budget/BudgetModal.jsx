import { useState, useEffect } from "react"
import { createBudget } from "../../api/budget"

export default function BudgetModal({ open, setOpen, editData, refresh }) {

  const [form, setForm] = useState({
    category: "Food",
    limit: "",
    month: ""
  })

  const [loading, setLoading] = useState(false)

  /* =========================
     PREFILL FOR EDIT
  ========================= */
  useEffect(() => {
    if (editData) {

      const safeMonth = editData.month || new Date().getMonth() + 1
      const safeYear = editData.year || new Date().getFullYear()

      setForm({
        category: editData.category || "Food",
        limit: editData.limit || "",
        month: `${safeYear}-${String(safeMonth).padStart(2, "0")}`
      })

    } else {
      // 🔥 Reset when switching to create mode
      setForm({
        category: "Food",
        limit: "",
        month: ""
      })
    }
  }, [editData])

  /* =========================
     CLOSE MODAL CLEANLY
  ========================= */
  const handleClose = () => {
    setOpen(false)
    setForm({
      category: "Food",
      limit: "",
      month: ""
    })
  }

  if (!open) return null

  /* =========================
     SAVE HANDLER
  ========================= */
  const handleSave = async () => {
    try {

      if (!form.limit || !form.month) {
        alert("Please fill all fields")
        return
      }

      setLoading(true)

      const [year, month] = form.month.split("-")

      await createBudget({
        category: form.category,
        limit: Number(form.limit),
        month: Number(month),
        year: Number(year)
      })

      refresh()   // 🔥 refresh parent
      handleClose()

    } catch (err) {
      console.log("Budget save error:", err)
      alert("Failed to save budget")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-gray-900 w-[420px] rounded-2xl p-6 border border-gray-800 shadow-2xl animate-fadeIn">

        <h2 className="text-xl font-semibold mb-4">
          {editData ? "Edit Budget ✏️" : "Set Budget 📊"}
        </h2>

        {/* Category */}
        <label className="text-sm text-gray-400">Category</label>
        <select
          value={form.category}
          className="w-full p-3 mt-1 mb-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
          onChange={(e)=>setForm({...form,category:e.target.value})}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Entertainment</option>
        </select>

        {/* Limit */}
        <label className="text-sm text-gray-400">Monthly Limit (₹)</label>
        <input
          type="number"
          value={form.limit}
          placeholder="5000"
          className="w-full p-3 mt-1 mb-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
          onChange={(e)=>setForm({...form,limit:e.target.value})}
        />

        {/* Month */}
        <label className="text-sm text-gray-400">Month</label>
        <input
          type="month"
          value={form.month}
          className="w-full p-3 mt-1 mb-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
          onChange={(e)=>setForm({...form,month:e.target.value})}
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3">

          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition shadow-lg disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Budget"}
          </button>

        </div>

      </div>
    </div>
  )
}