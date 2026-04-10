const Income = require("../models/Income")
const Expense = require("../models/Expense")

exports.getDashboard = async (req, res) => {
  try {

    const userId = req.user.id

    const expenses = await Expense.find({ user: userId })
    const income = await Income.find({ user: userId })

    /* =========================
       TOTALS
    ========================= */
    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0)
    const totalIncome = income.reduce((sum, i) => sum + i.amount, 0)

    /* =========================
       CATEGORY BREAKDOWN
    ========================= */
    const categories = {}

    expenses.forEach(e => {
      categories[e.category] =
        (categories[e.category] || 0) + e.amount
    })

    /* =========================
       RECENT (LATEST FIRST)
    ========================= */
    const recent = expenses
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)

    /* =========================
       MONTHLY MAP (SORTED 🔥)
    ========================= */
    const monthlyMap = {}

    // Expenses
    expenses.forEach(e => {
      const date = new Date(e.date)
      const key = `${date.getFullYear()}-${date.getMonth()}`

      if (!monthlyMap[key]) {
        monthlyMap[key] = {
          month: date.toLocaleString("default", { month: "short" }),
          year: date.getFullYear(),
          expense: 0,
          income: 0
        }
      }

      monthlyMap[key].expense += e.amount
    })

    // Income
    income.forEach(i => {
      const date = new Date(i.date)
      const key = `${date.getFullYear()}-${date.getMonth()}`

      if (!monthlyMap[key]) {
        monthlyMap[key] = {
          month: date.toLocaleString("default", { month: "short" }),
          year: date.getFullYear(),
          expense: 0,
          income: 0
        }
      }

      monthlyMap[key].income += i.amount
    })

    /* =========================
       SORT MONTHS (IMPORTANT 🔥)
    ========================= */
    const monthlyData = Object.values(monthlyMap).sort((a, b) => {
      return new Date(`${a.month} 1, ${a.year}`) - new Date(`${b.month} 1, ${b.year}`)
    })

    /* =========================
       SAVINGS TREND (%)
    ========================= */
    const savingsTrend = monthlyData.map(item => {

      const savings =
        item.income > 0
          ? ((item.income - item.expense) / item.income) * 100
          : 0

      return {
        month: item.month,
        savings: Number(savings.toFixed(1))
      }
    })

    /* =========================
       FINAL RESPONSE
    ========================= */
    res.json({
      total: totalExpense,
      totalIncome,
      categories,
      recent,
      monthlyData,
      savingsTrend   // 🔥 NEW FEATURE
    })

  } catch (err) {
    res.status(500).json(err.message)
  }
}