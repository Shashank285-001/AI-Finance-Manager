import API from "./axios"


// 🔐 LOGIN USER


export const loginUser = async (data) => {

    const res = await API.post("/auth/login", data)

    return res.data
}


// 📝 REGISTER USER
export const registerUser = async (data) => {

    const res = await API.post("/auth/register", data)

    return res.data
}
