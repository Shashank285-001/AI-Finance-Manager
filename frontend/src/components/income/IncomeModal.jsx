import { useState } from "react"
import { createIncome } from "../../api/income"

export default function IncomeModal({ open, setOpen, refresh }) {

  const [form, setForm] = useState({
    source: "",
    amount: "",
    date: ""
  })

  const handleSave = async () => {
    try {

      if (!form.source || !form.amount) {
        alert("Fill all fields")
        return
      }

      await createIncome({
        ...form,
        amount: Number(form.amount)
      })

      refresh()
      setOpen(false)

      setForm({
        source: "",
        amount: "",
        date: ""
      })

    } catch (err) {
      console.log(err)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-gray-900 p-6 rounded-xl w-[400px] border border-gray-800">

        <h2 className="text-lg font-semibold mb-4">
          Add Income 💰
        </h2>

        <input
          placeholder="Source (Salary, Freelance)"
          className="w-full p-3 mb-3 bg-gray-800 border border-gray-700 rounded"
          onChange={(e)=>setForm({...form,source:e.target.value})}
        />

        <input
          type="number"
          placeholder="Amount"
          className="w-full p-3 mb-3 bg-gray-800 border border-gray-700 rounded"
          onChange={(e)=>setForm({...form,amount:e.target.value})}
        />

        <input
          type="date"
          className="w-full p-3 mb-4 bg-gray-800 border border-gray-700 rounded"
          onChange={(e)=>setForm({...form,date:e.target.value})}
        />

        <div className="flex justify-end gap-2">

          <button
            onClick={()=>setOpen(false)}
            className="bg-gray-700 px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-green-600 px-4 py-2 rounded"
          >
            Save
          </button>

        </div>

      </div>
    </div>
  )
}