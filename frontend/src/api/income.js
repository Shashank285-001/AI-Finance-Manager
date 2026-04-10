import API from "./axios"

export const createIncome = async (data) => {
  const res = await API.post("/income", data)
  return res.data
}

export const getIncome = async () => {
  const res = await API.get("/income")
  return res.data
}

export const deleteIncome = async (id) => {
  const res = await API.delete(`/income/${id}`)
  return res.data
}