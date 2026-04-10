import API from "./axios"

export const getSavingsAnalytics = async () => {
  const res = await API.get("/analytics/savings")
  return res.data
}