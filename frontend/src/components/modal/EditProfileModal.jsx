import { useState, useEffect } from "react"

export default function EditProfileModal({ open, setOpen }){

  const [form, setForm] = useState({
    name:"",
    email:"",
    income:"",
    currency:"INR",
    goal:"Saving"
  })

  // ✅ Close on ESC key
  useEffect(()=>{
    const handleEsc = (e)=>{
      if(e.key === "Escape"){
        setOpen(false)
      }
    }

    window.addEventListener("keydown", handleEsc)

    return ()=> window.removeEventListener("keydown", handleEsc)
  },[setOpen])


  if(!open) return null

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = ()=>{
    console.log(form)

    // 🔥 Later:
    // axios.post("/api/profile", form)

    setOpen(false)
  }

  return(
    <div
      onClick={()=>setOpen(false)}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
    >

      {/* Prevent closing when clicking inside */}
      <div
        onClick={(e)=>e.stopPropagation()}
        className="bg-gray-900 w-[90%] max-w-md rounded-2xl p-6 border border-gray-800 shadow-2xl"
      >

        <h2 className="text-xl font-semibold mb-5">
          Edit Profile 👤
        </h2>

        {/* Name */}
        <input
          name="name"
          value={form.name}
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
        />

        {/* Email */}
        <input
          name="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
        />

        {/* Income */}
        <input
          name="income"
          type="number"
          value={form.income}
          placeholder="Monthly Income"
          onChange={handleChange}
          className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
        />

        {/* Currency */}
        <select
          name="currency"
          value={form.currency}
          onChange={handleChange}
          className="w-full p-3 mb-3 rounded-lg bg-gray-800 border border-gray-700"
        >
          <option value="INR">INR ₹</option>
          <option value="USD">USD $</option>
          <option value="EUR">EUR €</option>
        </select>

        {/* Goal */}
        <select
          name="goal"
          value={form.goal}
          onChange={handleChange}
          className="w-full p-3 mb-5 rounded-lg bg-gray-800 border border-gray-700"
        >
          <option>Saving</option>
          <option>Investing</option>
          <option>Debt Free</option>
          <option>Early Retirement</option>
        </select>

        {/* Buttons */}
        <div className="flex justify-end gap-3">

          <button
            onClick={()=>setOpen(false)}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition shadow-lg"
          >
            Save Changes
          </button>

        </div>

      </div>
    </div>
  )
}
