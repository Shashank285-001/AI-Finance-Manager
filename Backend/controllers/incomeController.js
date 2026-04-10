const Income = require("../models/Income")

// ADD INCOME
exports.addIncome = async (req,res)=>{
    try{

        const income = await Income.create({
            user:req.user.id,
            source:req.body.source,
            amount:req.body.amount,
            category:req.body.category,
            date:req.body.date
        })

        res.json(income)

    }catch(err){
        res.status(500).json(err.message)
    }
}


// GET INCOME
exports.getIncome = async (req,res)=>{
    try{

        const incomes = await Income.find({
            user:req.user.id
        }).sort({date:-1})

        res.json(incomes)

    }catch(err){
        res.status(500).json(err.message)
    }
}


// DELETE INCOME
exports.deleteIncome = async (req,res)=>{
    try{

        await Income.findByIdAndDelete(req.params.id)

        res.json("Income deleted")

    }catch(err){
        res.status(500).json(err.message)
    }
}