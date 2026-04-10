import axios from "axios"

const API = axios.create({
    baseURL:"http://localhost:5000/api",
    withCredentials:true
})

/**
 ⭐ In-memory token
 Safest storage possible.
*/
let accessToken = null

export const setAccessToken = (token)=>{
    accessToken = token
}

export const getAccessToken = ()=>accessToken


/**
 ===============================
 Attach token automatically
 ===============================
*/
API.interceptors.request.use((req)=>{

    const token = getAccessToken()

    if(token){
        req.headers.Authorization = `Bearer ${token}`
    }

    return req
})



/**
 =====================================
 AUTO REFRESH (Senior Level Pattern)
 =====================================
*/

let isRefreshing = false
let refreshSubscribers = []

const onRefreshed = (token)=>{
    refreshSubscribers.forEach(cb => cb(token))
    refreshSubscribers = []
}

const addSubscriber = (callback)=>{
    refreshSubscribers.push(callback)
}

API.interceptors.response.use(

    res => res,

    async (error)=>{

        const originalRequest = error.config

        if(
            error.response?.status === 401 &&
            !originalRequest._retry
        ){

            /**
             Prevent multiple refresh calls
            */
            if(isRefreshing){

                return new Promise(resolve=>{
                    addSubscriber((token)=>{
                        originalRequest.headers.Authorization =
                            `Bearer ${token}`

                        resolve(API(originalRequest))
                    })
                })
            }

            originalRequest._retry = true
            isRefreshing = true

            try{

                const res = await axios.post(
                    "http://localhost:5000/api/auth/refresh",
                    {},
                    { withCredentials:true }
                )

                const newToken = res.data.accessToken

                setAccessToken(newToken)

                isRefreshing = false
                onRefreshed(newToken)

                originalRequest.headers.Authorization =
                    `Bearer ${newToken}`

                return API(originalRequest)

            }catch(err){

                isRefreshing = false

                /**
                 HARD LOGOUT
                */
                window.location.href="/login"

                return Promise.reject(err)
            }
        }

        return Promise.reject(error)
    }
)

export default API
