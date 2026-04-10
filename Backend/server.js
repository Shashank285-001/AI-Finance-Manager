require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const cookieParser = require("cookie-parser")


const authRoutes = require("./routes/authRoute")
const userRoutes = require("./routes/userRoute")
const expenseRoutes = require("./routes/expenseRoute")
const dashboardRoutes = require("./routes/dashboardRoute")
const budgetRoutes = require("./routes/budgetRoute")
const insightRoutes = require("./routes/insightRoute")
const reportRoutes = require("./routes/reportRoute")
const incomeRoutes = require("./routes/incomeRoute")
const aiRoute = require("./routes/aiRoute")


const analyticRoutes = require("./routes/analyticRoute")


// const aiRoute = require("./routes/aiRoute")



const app = express()

/* ===============================
   MIDDLEWARE
================================ */

// CORS (required for cookies)
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())


/* ===============================
   ROUTES
================================ */

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/expenses", expenseRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/budgets", budgetRoutes)
app.use("/api/insights", insightRoutes)
app.use("/api/reports",reportRoutes)
app.use("/api/income", incomeRoutes)
app.use("/api/ai", aiRoute)
app.use("/api/analytics", analyticRoutes)


/* ===============================
   HEALTH CHECK
================================ */

app.get("/", (req,res)=>{
    res.send("API Running 🚀")
})


/* ===============================
   DATABASE CONNECTION
================================ */

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected")
})
.catch((err)=>{
    console.error("MongoDB connection error:", err)
})

/* ===============================
   SERVER START
================================ */

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})