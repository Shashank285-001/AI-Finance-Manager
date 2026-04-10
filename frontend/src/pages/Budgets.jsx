import Layout from "../components/layout/Layout"
import BudgetModal from "../components/budget/BudgetModal"
import BudgetCard from "../components/budget/BudgetCard"

import { useState, useEffect } from "react"
import { getBudgets } from "../api/budget"
import { getDashboardData } from "../api/dashboard"

export default function Budgets() {

  const [open, setOpen] = useState(false)
  const [budgets, setBudgets] = useState([])
  const [expenses, setExpenses] = useState([])
  const [editData, setEditData] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const b = await getBudgets()
      const d = await getDashboardData()

      setBudgets(b)
      setExpenses(d.recent || [])

    } catch (err) {
      console.log(err)
    }
  }

  const getSpent = (category) => {
    return expenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
  }

  const handleEdit = (budget) => {
    setEditData(budget)
    setOpen(true)
  }

  return (
    <Layout>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Budgets</h1>

        <button
          onClick={() => {
            setEditData(null)
            setOpen(true)
          }}
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-lg"
        >
          + Set Budget
        </button>
      </div>

      {/* Modal */}
      <BudgetModal
        open={open}
        setOpen={setOpen}
        editData={editData}
        refresh={fetchData}
      />

      {/* Budget Grid */}
      {budgets.length === 0 ? (
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-gray-400">
          No budgets set yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {budgets.map(b => (
            <BudgetCard
              key={b._id}
              budget={b}
              spent={getSpent(b.category)}
              onEdit={handleEdit}
              refresh={fetchData}
            />
          ))}

        </div>
      )}

    </Layout>
  )
}