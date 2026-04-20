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
          type: Number,
          
        },  
        service_price: {
          type: Number,
          
        },
        discount: {
          type: String,
        },
        amount: {
          type: Number,
          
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
, { collection: 'servicebills' });

servicebillSchema.index({ invoice_no: 1 });
servicebillSchema.index({ payment_mode: 1, createdAt: -1 });
servicebillSchema.index({ createdAt: -1 });
servicebillSchema.index({ customer_phone: 1 });
servicebillSchema.index({ membership_no: 1 });
servicebillSchema.index({ "service_details.staffname": 1 });

module.exports = mongoose.model('ServiceBilling', servicebillSchema, 'servicebills');