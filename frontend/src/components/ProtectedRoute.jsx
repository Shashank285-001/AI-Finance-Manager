import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext";


export default function ProtectedRoute({ children }){

    const { isAuthenticated, loading } = useAuth()
    const location = useLocation()

    /**
     ✅ Prevent rendering before auth check
    */
    if(loading){
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
                Checking authentication...
            </div>
        )
    }

    /**
     ✅ Redirect if NOT logged in
     * VERY IMPORTANT:
     * Save the page user tried to visit
     */
    if(!isAuthenticated){
        return (
            <Navigate 
                to="/login"
                replace
                state={{ from: location }}
            />
        )
    }

    return children
}
