const Expense = require("../models/Expense")
const mongoose = require("mongoose")

exports.getInsights = async (req,res)=>{
    try{

        const userId = new mongoose.Types.ObjectId(req.user)

        const now = new Date()

        const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
        const lastMonthStart = new Date(now.getFullYear(), now.getMonth()-1, 1)
        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0)

        // CURRENT MONTH
        const current = await Expense.aggregate([
            {
                $match:{
                    user:userId,
                    date:{$gte:currentMonthStart}
                }
            },
            {
                $group:{
                    _id:"$category",
                    total:{$sum:"$amount"}
                }
            }
        ])

        // LAST MONTH
        const last = await Expense.aggregate([
            {
                $match:{
                    user:userId,
                    date:{
                        $gte:lastMonthStart,
                        $lte:lastMonthEnd
                    }
                }
            },
            {
                $group:{
                    _id:"$category",
                    total:{$sum:"$amount"}
                }
            }
        ])

        // Convert to map for easy compare
        const lastMap = {}
        last.forEach(l=>{
            lastMap[l._id] = l.total
        })

        const insights = []

        current.forEach(c=>{

            const prev = lastMap[c._id] || 0

            if(prev === 0 && c.total > 2000){
                insights.push(`⚠ New high spending detected in ${c._id}`)
            }

            if(prev > 0){

                const change = ((c.total - prev)/prev)*100

                if(change > 20){
                    insights.push(`⚠ You spent ${change.toFixed(0)}% more on ${c._id}`)
                }

                if(change < -20){
                    insights.push(`✅ Great job! Spending on ${c._id} dropped ${Math.abs(change.toFixed(0))}%`)
                }

            }

        })

        // fallback insight
        if(insights.length === 0){
            insights.push("✅ Your spending looks stable this month.")
        }

        res.json(insights)

    }catch(err){
        res.status(500).json(err.message)
    }
}
