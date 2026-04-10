const Budget = require("../models/Budget")
const Expense = require("../models/Expense")

/* ================================
   CREATE BUDGET
================================ */
exports.createBudget = async (req, res) => {
  try {
    const { category, limit, month, year } = req.body

    if (!category || !limit || !month || !year) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const budget = await Budget.create({
      user: req.user.id,
      category,
      limit,
      month,
      year
    })

    res.status(201).json(budget)

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


/* ================================
   CREATE / UPDATE (SMART UPSERT)
================================ */
exports.setBudget = async (req, res) => {
  try {

    const { category, limit, month, year } = req.body

    if (!category || !limit || !month || !year) {
      return res.status(400).json({ message: "All fields are required" })
    }

    let budget = await Budget.findOne({
      user: req.user.id,
      category,
      month,
      year
    })

    if (budget) {
      budget.limit = limit
      await budget.save()
      return res.json(budget)
    }

    budget = await Budget.create({
      user: req.user.id,
      category,
      limit,
      month,
      year
    })

    res.status(201).json(budget)

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


/* ================================
   GET ALL BUDGETS
================================ */
exports.getBudgets = async (req, res) => {
  try {

    const budgets = await Budget.find({
      user: req.user.id
    }).sort({ createdAt: -1 })

    res.json(budgets)

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


/* ================================
   DELETE BUDGET
================================ */
exports.deleteBudget = async (req, res) => {
  try {

    const budget = await Budget.findById(req.params.id)

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" })
    }

    if (budget.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    await budget.deleteOne()

    res.json({ message: "Budget deleted successfully" })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


/* ================================
   🚨 BUDGET ALERT SYSTEM
================================ */
exports.getBudgetAlerts = async (req, res) => {
  try {

    const currentDate = new Date()
    const month = currentDate.getMonth() + 1
    const year = currentDate.getFullYear()

    const budgets = await Budget.find({
      user: req.user.id,
      month,
      year
    })

    const alerts = []

    for (const budget of budgets) {

      const spent = await Expense.aggregate([
        {
          $match: {
            user: budget.user,
            category: budget.category,
            date: {
              $gte: new Date(year, month - 1, 1),
              $lte: new Date(year, month, 0)
            }
          }
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ])

      const totalSpent = spent[0]?.total || 0
      const percent = (totalSpent / budget.limit) * 100

      if (percent >= 100) {
        alerts.push({
          type: "danger",
          message: `🚨 ${budget.category} budget exceeded! ₹${totalSpent}/${budget.limit}`,
          percent: percent.toFixed(1)
        })
      }
      else if (percent >= 80) {
        alerts.push({
          type: "warning",
          message: `⚠️ ${budget.category} budget almost reached (${percent.toFixed(1)}%)`,
          percent: percent.toFixed(1)
        })
      }
    }

    res.json({ alerts })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}