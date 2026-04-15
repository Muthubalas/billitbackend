const mongoose = require("mongoose");

const stockoutSchema = new mongoose.Schema({
    Product_id : String,
    Product_quantity:String,
    Product_type:String,
},{ timestamps: true })

const Stockout = mongoose.model('Stockout',stockoutSchema);

// export 

module.exports = Stockout;