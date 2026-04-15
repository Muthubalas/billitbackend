const mongoose = require("mongoose");


const OrdererSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: true,
  },
  customername: {
    type: String,
    default: '',
  },
  phone: {
    type: Number,
    // default: ''
  },
  products: [{
   
    name: {
      type: String,
      required: true,
    },
    rate: {
      type: Number,
      required: true,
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
  orderAmount: {
    type: Number,
    required: true,
  },
  sgst: {
    type: Number,
    required: true,
  },
  cgst: {
    type: Number,
    required: true,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  totalItem:{
    type: Number,
    required: true,
  },
  totalQuantity:{
    type: Number,
    required: true,
  },
  discount:{
    type: Number,
    required: true,
  },
  payMode: {
    type: String,
   
    default: '',
  },
  date: {
    type:Date,
    required: true
  },
  time: {
    type: String,
    required: true
  }
});






const Order = mongoose.model("Order", OrdererSchema);

module.exports=Order