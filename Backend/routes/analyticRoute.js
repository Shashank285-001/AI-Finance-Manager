const router = require("express").Router()
const auth = require("../middleware/authMiddleware")

const {
  getSavingsAnalytics
} = require("../controllers/analyticController")

router.get("/savings", auth, getSavingsAnalytics)

module.exports = router