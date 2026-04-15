const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    Product_name: String,
    Product_id : String,
    Product_price : Number,
    Product_category:String,
    Product_description:String,
    Product_quantity:{
        type:Number,
        default:0,
    },
    Product_type:String,
    stockout:{
        type:Number,
        default:0,
    },

},{ timestamps: true })

const Product = mongoose.model('Product',productSchema);

// export 

module.exports = Product;