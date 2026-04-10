import { useState } from "react"
import { loginUser } from "../api/auth"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { setAccessToken } from "../api/axios"

export default function Login(){

    const [form, setForm] = useState({
        email:"",
        password:""
    })

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleLogin = async () => {

        try{

            const data = await loginUser(form)

            /**
             ⭐ Put token into memory
            */
            setAccessToken(data.accessToken)

            /**
             Save to context
            */
            login({
                token:data.accessToken,
                user:data.user
            })

            navigate("/dashboard")

        }catch(err){
            alert(err)
        }
    }

    return(
        <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">

            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 w-96">

                <h1 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h1>

                <input
                    className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
                    placeholder="Email"
                    onChange={(e)=>setForm({...form,email:e.target.value})}
                />

                <input
                    type="password"
                    className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
                    placeholder="Password"
                    onChange={(e)=>setForm({...form,password:e.target.value})}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 py-3 rounded font-semibold hover:bg-blue-700 transition"
                >
                    Login
                </button>

            </div>

        </div>
    )
}
