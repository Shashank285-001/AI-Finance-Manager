const mongoose = require("mongoose")

const budgetSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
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
        required:true
    },

    limit:{
        type:Number,
        required:true,
        min:0
    },

    month:{
        type:Number, // 1–12
        required:true
    },

    year:{
        type:Number,
        required:true
    }

},{timestamps:true})

module.exports = mongoose.model("Budget",budgetSchema)