import { useEffect, useState } from "react"
import Layout from "../components/layout/Layout"
import { getExpenses, deleteExpense } from "../api/expense"
import AddExpenseModal from "../components/expenses/AddExpenseModal"

export default function Expenses(){

    const [expenses,setExpenses] = useState([])
    const [open,setOpen] = useState(false)

    const fetchExpenses = async ()=>{
        try{
            const data = await getExpenses()
            setExpenses(data)
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        fetchExpenses()
    },[])

    const handleDelete = async (id)=>{
        try{
            await deleteExpense(id)
            fetchExpenses() // ✅ refresh table
        }
        catch(err){
            console.log(err)
        }
    }

    return(
        <Layout>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Expenses</h1>

                <button
                    onClick={()=>setOpen(true)}
                    className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
                >
                    + Add Expense
                </button>
            </div>

            {/* TABLE */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">

                {expenses.length === 0 ? (
                    <p className="text-gray-400">No expenses yet.</p>
                ) : (

                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 border-b border-gray-800">
                                <th className="py-3">Title</th>
                                <th>Amount</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            {expenses.map(exp=>(
                                <tr key={exp._id} className="border-b border-gray-800">

                                    <td className="py-3">{exp.title}</td>
                                    <td>₹{exp.amount}</td>
                                    <td>{exp.category}</td>
                                    <td>
                                        {new Date(exp.date).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <button
                                            onClick={()=>handleDelete(exp._id)}
                                            className="text-red-400 hover:text-red-600"
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

            </div>

            {/* MODAL */}
            <AddExpenseModal
                open={open}
                setOpen={setOpen}
            />

        </Layout>
    )
}
