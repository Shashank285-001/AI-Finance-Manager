import { useEffect, useState } from "react"
import Layout from "../components/layout/Layout"
import IncomeModal from "../components/income/IncomeModal"
import IncomeCard from "../components/income/IncomeCard"

import { getIncome, deleteIncome } from "../api/income"

export default function Income() {

  const [open, setOpen] = useState(false)
  const [incomes, setIncomes] = useState([])

  /* =========================
     FETCH
  ========================= */
  const fetchIncome = async () => {
    try {
      const res = await getIncome()
      setIncomes(res || [])
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchIncome()
  }, [])

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (id) => {
    try {
      await deleteIncome(id)
      fetchIncome()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <Layout>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Income 💰
        </h1>

        <button
          onClick={()=>setOpen(true)}
          className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Add Income
        </button>

      </div>

      {/* Modal */}
      <IncomeModal
        open={open}
        setOpen={setOpen}
        refresh={fetchIncome}
      />

      {/* List */}
      {incomes.length === 0 ? (

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-gray-400">
          No income added yet.
        </div>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

          {incomes.map(income => (
            <IncomeCard
              key={income._id}
              income={income}
              onDelete={handleDelete}
            />
          ))}

        </div>

      )}

    </Layout>
  )
}