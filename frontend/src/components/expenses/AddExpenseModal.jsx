import { useState, useContext } from "react"
import { addExpense } from "../../api/expense"
import { RefreshContext } from "../../context/RefreshContext"

export default function AddExpenseModal({ open, setOpen }){

    const { triggerRefresh } = useContext(RefreshContext)

    const [form,setForm] = useState({
        title:"",
        amount:"",
        category:"General"
    })

    const [loading,setLoading] = useState(false)

    if(!open) return null


    const handleSubmit = async ()=>{

        // ✅ Validation
        if(!form.title || !form.amount){
            alert("Please fill all fields")
            return
        }

        try{

            setLoading(true)

            await addExpense({
                ...form,
                amount:Number(form.amount)
            })

            triggerRefresh() // 🔥 dashboard auto update
            setOpen(false)

            // Reset form
            setForm({
                title:"",
                amount:"",
                category:"General"
            })

        }catch(err){
            console.log(err)
            alert("Failed to add expense")
        }finally{
            setLoading(false)
        }
    }


    return(
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

            <div className="bg-gray-900 p-6 rounded-xl w-96 border border-gray-800">

                <h2 className="text-xl font-bold mb-4">
                    Add Expense
                </h2>

                <input
                    value={form.title}
                    placeholder="Title"
                    className="w-full p-3 mb-3 rounded bg-gray-800"
                    onChange={(e)=>setForm({...form,title:e.target.value})}
                />

                <input
                    value={form.amount}
                    type="number"
                    placeholder="Amount"
                    className="w-full p-3 mb-3 rounded bg-gray-800"
                    onChange={(e)=>setForm({...form,amount:e.target.value})}
                />

                <select
                    value={form.category}
                    className="w-full p-3 mb-4 rounded bg-gray-800"
                    onChange={(e)=>setForm({...form,category:e.target.value})}
                >
                    <option>General</option>
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Shopping</option>
                </select>

                <div className="flex justify-end gap-3">

                    <button
                        onClick={()=>setOpen(false)}
                        className="bg-gray-700 px-4 py-2 rounded"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={handleSubmit}
                        className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Adding..." : "Add"}
                    </button>

                </div>

            </div>

        </div>
    )
}
