
// customer schema

const Expense = require("../model/expense_schema");

// fetch the data from database
const listExpense = async (req,res)=>{

    try{
        const listExpense = await Expense.find().sort({ createdAt: -1 });

        res.json({
            listExpense,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeExpense = async (req,res) => {
    
    const name = req.body.name;
    const date = req.body.date;
    const amount = req.body.amount;
    const description = req.body.description;

    
    try {
        const customer = await Expense.create({
            name,
            date,
            amount,
            description,
        })
    
        res.json({
            customer
        });
        
    } catch (error) {
        // 
        if (error.code === 11000) {
            // Extract the duplicate key value from the error message
            const duplicateKey = Object.keys(error.keyPattern)[0];
            res
                .status(500)
                .json({ message: duplicateKey+" already exists." })
            

          } else {
            // Log other errors
            res
            .status(500)
                .json({message: 'Error adding expense: '+error});
            
          }
    }
}

// fetch the unique member using ID
const findExpense = async (req,res)=>{
    
    try {
        const ExpenseID = req.params.id;

        const findExpense = await Expense.findById(ExpenseID);

        res.json({
            findExpense
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the customer
const updateExpense = async (req,res) => {
    const ExpenseID = req.params.id;

    const name = req.body.name;
    const date = req.body.date;
    const amount = req.body.amount;
    const description = req.body.description;

    try {

        await Expense.findByIdAndUpdate(ExpenseID, {
            name,
            date,
            amount,
            description,
            
        })
    
        const updateExpense = await Expense.findById(ExpenseID);
    
        res.json({
            updateExpense
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
    

    
    
}

// delete customer
const deleteExpense = async (req,res)=>{

    const ExpenseID = req.params.id;

    try {
        const deleteExpense = await Expense.findByIdAndDelete(ExpenseID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};



module.exports = {
    listExpense,
    storeExpense,
    findExpense,
    updateExpense,
    deleteExpense,
};               



