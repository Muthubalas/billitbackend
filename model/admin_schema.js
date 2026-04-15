const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    name: {
      type:String,
      unique: true,
    },
    phone : String,
    email : {
        type:String,
        unique: true,

    },
    password:String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    role:String
}, { timestamps: true });

const Admin = mongoose.model('Admin',adminSchema);

// export 

module.exports = Admin;