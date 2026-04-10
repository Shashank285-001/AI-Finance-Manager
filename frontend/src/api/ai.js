import axios from "./axios"

export const getAIResponse = async () => {
  const res = await axios.get("/ai")
  return res.data
}