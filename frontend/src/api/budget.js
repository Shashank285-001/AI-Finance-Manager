import axios from "./axios"

export const getBudgets = async () => {
  const res = await axios.get("/budgets")
  return res.data
}

export const createBudget = async (data) => {
  const res = await axios.post("/budgets", data)
  return res.data
}

export const deleteBudget = async (id) => {
  const res = await axios.delete(`/budgets/${id}`)
  return res.data
}

export const getBudgetAlerts = async () => {
  const res = await axios.get("/budgets/alerts")
  return res.data
}