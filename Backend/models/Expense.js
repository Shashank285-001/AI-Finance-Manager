const mongoose = require("mongoose")

const expenseSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    title:{
        type:String,
        required:true,
        trim:true
    },

    amount:{
        type:Number,
        required:true,
        min:0   // prevents negative expenses
    },

    category:{
        type:String,
        enum:[
            "Food",
            "Travel",
            "Shopping",
            "Bills",
            "Entertainment",
            "Health",
            "Education",
            "Other"
        ],
        default:"Other"
    },

    notes:{
        type:String,
        maxlength:200
    },

    paymentMethod:{
        type:String,
        enum:["Cash","Card","UPI","NetBanking"],
        default:"UPI"
    },

    date:{
        type:Date,
        default:Date.now
    }

},{timestamps:true})

module.exports = mongoose.model("Expense",expenseSchema)
