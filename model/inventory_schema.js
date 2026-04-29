
const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
    Product_name: String,
    Product_id : String,
    Product_price : Number,
    Product_quantity:Number,
    Product_category:String,
    Product_type:String
},{ timestamps: true })

const Inventory = mongoose.model('Inventory',inventorySchema);

// export 

module.exports = Inventory;