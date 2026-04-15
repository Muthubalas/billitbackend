const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    
    customer_name : String,
    customer_phone : {
        type: String,
    },
    customer_id : String,
    membership_no: {
      				type: String,
                   default: null 
                   },
    gender : String,
    address : String,
    email: {
      type: String,
      default: null,
      unique: false,
                   },
    insta_id : String,
    date: String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
})

const Customer = mongoose.model('Customer',customerSchema);

// export 

module.exports = Customer;