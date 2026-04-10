const Expense = require("../models/Expense")

/* ================================
ADD EXPENSE
================================ */


exports.createExpense = async (req, res) => {
  try {

    const { title, amount, category, notes, paymentMethod, date } = req.body

    /**
     ✅ VALIDATION
    */
    if (!title || !amount) {
      return res.status(400).json("Title and amount are required")
    }

    /**
     ✅ CREATE EXPENSE
    */
    const expense = await Expense.create({
      title: title.trim(),
      amount: Number(amount),   // ✅ ensures number
      category: category || "Other",
      notes: notes || "",
      paymentMethod: paymentMethod || "UPI",
      date: date ? new Date(date) : new Date(),

      /**
       🔥 CRITICAL FIX
      */
      user: req.user.id
    })

    console.log("Expense created:", expense)

    res.status(201).json(expense)

  } catch (err) {
    console.error("Create Expense Error:", err)
    res.status(500).json("Server error")
  }
}
exports.addExpense = async (req,res)=>{

    try{

        const { title, amount, category, date } = req.body

        const expense = await Expense.create({
            user:req.user.id,
            title,
            amount,
            category,
            date
        })

        res.status(201).json(expense)

    }catch(err){
        res.status(500).json({message:err.message})
    }

}


/* ================================
GET ALL EXPENSES
================================ */

exports.getExpenses = async (req,res)=>{

    try{

        const { category, startDate, endDate } = req.query

        let filter = { user:req.user.id }

        if(category){
            filter.category = category
        }

        if(startDate && endDate){
            filter.date = {
                $gte:new Date(startDate),
                $lte:new Date(endDate)
            }
        }

        const expenses = await Expense
            .find(filter)
            .sort({date:-1})

        res.json(expenses)

    }catch(err){
        res.status(500).json({message:err.message})
    }

}


/* ================================
UPDATE EXPENSE
================================ */

exports.updateExpense = async (req,res)=>{

    try{

        const expense = await Expense.findById(req.params.id)

        if(!expense){
            return res.status(404).json({message:"Expense not found"})
        }

        if(expense.user.toString() !== req.user.id){
            return res.status(403).json({message:"Unauthorized"})
        }

        const updated = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new:true }
        )

        res.json(updated)

    }catch(err){
        res.status(500).json({message:err.message})
    }

}


/* ================================
DELETE EXPENSE
================================ */

exports.deleteExpense = async (req,res)=>{

    try{

        const expense = await Expense.findById(req.params.id)

        if(!expense){
            return res.status(404).json({message:"Expense not found"})
        }

        if(expense.user.toString() !== req.user.id){
            return res.status(403).json({message:"Unauthorized"})
        }

        await expense.deleteOne()

        res.json({message:"Expense deleted"})

    }catch(err){
        res.status(500).json({message:err.message})
    }

}