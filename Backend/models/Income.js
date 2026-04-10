const mongoose = require("mongoose")

const incomeSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    source:{
        type:String,
        required:true
    },

    amount:{
        type:Number,
        required:true,
        min:0
    },

    category:{
        type:String,
        enum:[
            "Salary",
            "Freelance",
            "Business",
            "Investment",
            "Gift",
            "Other"
        ],
        default:"Other"
    },

    date:{
        type:Date,
        default:Date.now
    }

},{timestamps:true})

module.exports = mongoose.model("Income",incomeSchema)