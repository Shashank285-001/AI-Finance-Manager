import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoute({children, roles}){

    const {user,loading,isAuthenticated} = useAuth()

    if(loading) return <div>Loading...</div>

    if(!isAuthenticated){
        return <Navigate to="/login"/>
    }

    // 🔥 Role Check
    if(roles && !roles.includes(user?.role)){
        return <Navigate to="/dashboard"/>
    }

    return children
}
