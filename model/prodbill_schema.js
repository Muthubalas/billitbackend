const mongoose = require("mongoose");

const productbillSchema = new mongoose.Schema({
    invoice_no:String,
    customer_name:String,
    customer_phone:String,
     gender:String,
    product_details:[{

        Product_name: {
          type: String,
          required: true,
        },
        Product_category: {
          type: String,
          required: true,
        },
        staffname: {
            type: String,
            required: true,
          },
        Product_price: {
          type: String,
          required: true,
        },
        Product_id: {
          type: String,
          required: true,
        },
        discount: {
          type: String,
        },
        quantity: {
          type: Number,
          required: true,
        },
        amount: {
          type: Number,
          required: true,
        }
      }],
    payment_mode:String,
    sub_total:String,
    gst:String,
    total:String,
    date:String,
    cash_amount:String,
    UPI_amount:String,
    membership_no:String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
  }
, { collection: 'productbills' });

productbillSchema.index({ date: 1 });
productbillSchema.index({ date: 1, invoice_no: 1, customer_name: 1, payment_mode: 1 });

module.exports = mongoose.model('ProductBilling', productbillSchema, 'productbills');