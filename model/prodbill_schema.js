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
    sub_total:Number,
    gst:Number,
    total:Number,
    date:Date,
    cash_amount:Number,
    UPI_amount:Number,
    membership_no:String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
  }
, { collection: 'productbills' });

productbillSchema.index({ invoice_no: 1 });
productbillSchema.index({ payment_mode: 1, createdAt: -1 });
productbillSchema.index({ createdAt: -1 });
productbillSchema.index({ customer_phone: 1 });
productbillSchema.index({ membership_no: 1 });
productbillSchema.index({ "product_details.staffname": 1 });

module.exports = mongoose.model('ProductBilling', productbillSchema, 'productbills');