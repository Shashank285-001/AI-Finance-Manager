const router = require("express").Router()
const auth = require("../middleware/authMiddleware")

const {
    downloadMonthlyReport
} = require("../controllers/reportController")

router.get("/monthly",auth,downloadMonthlyReport)

module.exports = router