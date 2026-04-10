const Income = require("../models/Income")
const Expense = require("../models/Expense")

exports.getSavingsAnalytics = async (req, res) => {
  try {
    const userId = req.user.id

    const incomes = await Income.find({ user: userId })
    const expenses = await Expense.find({ user: userId })

    const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0)
    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0)

    const savings = totalIncome - totalExpense

    const savingsRate =
      totalIncome > 0
        ? ((savings / totalIncome) * 100).toFixed(1)
        : 0

    /* =========================
       MONTHLY TREND
    ========================= */
    const monthlyMap = {}

    incomes.forEach(i => {
      const date = new Date(i.date)
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`

      if (!monthlyMap[key]) {
        monthlyMap[key] = { income: 0, expense: 0 }
      }

      monthlyMap[key].income += i.amount
    })

    expenses.forEach(e => {
      const date = new Date(e.date)
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`

      if (!monthlyMap[key]) {
        monthlyMap[key] = { income: 0, expense: 0 }
      }

      monthlyMap[key].expense += e.amount
    })

    const trend = Object.keys(monthlyMap).map(key => {
      const [year, month] = key.split("-")

      return {
        month: `${month}/${year}`,
        income: monthlyMap[key].income,
        expense: monthlyMap[key].expense,
        savings:
          monthlyMap[key].income - monthlyMap[key].expense
      }
    })

    /* =========================
       SMART INSIGHT
    ========================= */
    let insight = "👍 Good financial discipline"

    if (savingsRate < 20) {
      insight = "⚠️ Your savings are low. Try reducing expenses."
    } else if (savingsRate > 40) {
      insight = "🔥 Excellent savings rate!"
    }

    res.json({
      totalIncome,
      totalExpense,
      savings,
      savingsRate,
      trend,
      insight
    })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}