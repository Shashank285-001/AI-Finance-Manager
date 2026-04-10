import { createContext, useContext, useState, useEffect } from "react"
import API, { setAccessToken } from "../api/axios"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(null)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    /**
     Silent refresh on app load
    */
    useEffect(()=>{

        const initAuth = async () => {

            try{

                const res = await API.post("/auth/refresh")

                setAccessToken(res.data.accessToken)

                setToken(res.data.accessToken)
                setUser(res.data.user)

            }catch{

                setAccessToken(null)
                setToken(null)
                setUser(null)

            }finally{
                setLoading(false)
            }
        }

        initAuth()

    },[])


    /**
     LOGIN
    */
    const login = ({ accessToken, user }) => {

        setAccessToken(accessToken)

        setToken(accessToken)
        setUser(user)
    }


    /**
     LOGOUT
    */
    const logout = async () => {

        try{
            await API.post("/auth/logout")
        }catch{}

        setAccessToken(null)

        setToken(null)
        setUser(null)
    }

    return(
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                loading,
                isAuthenticated: !!token
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
