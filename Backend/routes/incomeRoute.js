const router = require("express").Router()
const auth = require("../middleware/authMiddleware")

const {
    addIncome,
    getIncome,
    deleteIncome
} = require("../controllers/incomeController")

router.post("/",auth,addIncome)

router.get("/",auth,getIncome)

router.delete("/:id",auth,deleteIncome)

module.exports = router