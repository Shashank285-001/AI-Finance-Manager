import API from "./axios"

export const getDashboardData = async () => {

    const res = await API.get("/dashboard")

    return res.data
}
