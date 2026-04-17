const mongoose = require("mongoose");

const servicebillSchema = new mongoose.Schema({
    invoice_no:String,
    customer_name:String,
    customer_phone:String,
    gender:String,
    service_details:[{
   
        service_name: {
          type: String,
    
        },
        service_gender: {
          type: String,
          
        },
        staffname: {
            type: String,

        },
        quantity: {
          type: String,
          
        },  
        service_price: {
          type: String,
          
        },
        discount: {
          type: String,
        },
        amount: {
          type: String,
          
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
, { collection: 'servicebills' });

// Index date for fast range queries
servicebillSchema.index({ date: 1 });

// Compound index for combined filters
servicebillSchema.index({ date: 1, invoice_no: 1, customer_name: 1, payment_mode: 1 });

module.exports = mongoose.model('ServiceBilling', servicebillSchema, 'servicebills');