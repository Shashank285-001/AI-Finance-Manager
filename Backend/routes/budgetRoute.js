const router = require("express").Router()
const auth = require("../middleware/authMiddleware")

const {
  setBudget,
  getBudgets,
  deleteBudget,
  getBudgetAlerts
} = require("../controllers/budgetController")

router.post("/", auth, setBudget)
router.get("/", auth, getBudgets)
router.delete("/:id", auth, deleteBudget)
router.get("/alerts", auth, getBudgetAlerts)

module.exports = router