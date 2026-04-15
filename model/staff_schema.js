// importing mongoose
const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    profile_pic:String,
    name:String,
    gender:String,
    date_of_joining:Date,
    designation:String,
    employee_id:String,
    blood_group:String,
    phone:String,
    address:String,
    initial:String,
    ID_proof_no:String,
    ID_proof:String,
    emergency_contact:String,
    submitted:String,
    email : {
      type: String,
      default: null,
      unique: false,
                   },

    
  }, { timestamps: true });

const Staff = mongoose.model('Staff',staffSchema);

module.exports = Staff;