import Layout from "../components/layout/Layout"
import EditProfileModal from "../components/modal/EditProfileModal"
import { useState } from "react"

export default function Profile(){

  const [open, setOpen] = useState(false)

  return(
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Profile 👤
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

        <p>Name: Shashank</p>
        <p>Email: shashank@email.com</p>

        <button
          onClick={()=>setOpen(true)}
          className="mt-4 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Edit Profile
        </button>

      </div>

      <EditProfileModal open={open} setOpen={setOpen}/>

    </Layout>
  )
}
