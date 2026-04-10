const router = require("express").Router()
const auth = require("../middleware/authMiddleware")
const { askAI } = require("../controllers/aiController")

router.get("/", auth, askAI)

module.exports = router