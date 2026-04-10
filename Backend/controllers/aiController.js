const { GoogleGenerativeAI } = require("@google/generative-ai")

const Expense = require("../models/Expense")
const Income = require("../models/Income")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

exports.askAI = async (req, res) => {
  try {

    const userId = req.user.id

    const expenses = await Expense.find({ user: userId })
    const income = await Income.find({ user: userId })

    /* =========================
       CALCULATIONS
    ========================= */
    const totalExpense = expenses.reduce((s,e)=>s+e.amount,0)
    const totalIncome = income.reduce((s,i)=>s+i.amount,0)
    const savings = totalIncome - totalExpense

    const categories = {}
    expenses.forEach(e=>{
      categories[e.category] =
        (categories[e.category] || 0) + e.amount
    })

    /* =========================
       REAL AI PROMPT
    ========================= */
    const prompt = `
You are a smart AI financial advisor.

User Financial Data:
- Income: ₹${totalIncome}
- Expense: ₹${totalExpense}
- Savings: ₹${savings}

Category Breakdown:
${JSON.stringify(categories)}

Give 3 short personalized financial suggestions.
`

    let message = ""

    try {

      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash"
      })

      const result = await model.generateContent(prompt)

      message = result.response.text()

    } catch (err) {

      console.log("❌ AI failed → fallback used")

      /* 🔥 FALLBACK (VERY IMPORTANT) */
      message = `📊 Expense: ₹${totalExpense}
💰 Income: ₹${totalIncome}

👉 You spend most on ${
        Object.keys(categories)[0] || "various categories"
      }

👉 Try saving at least 20%`
    }

    res.json({ message })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}