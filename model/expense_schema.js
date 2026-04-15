const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    name: String,
    date : String,
    amount:String,
    description:String,
},{ timestamps: true })

const Expense = mongoose.model('Expense',expenseSchema);

// export 

module.exports = Expense;