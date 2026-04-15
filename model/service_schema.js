const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    service_name: String,
    service_id : String,
    service_price : Number,
    service_gender:String,
    service_description:String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
})

const Service = mongoose.model('Service',serviceSchema);

// export 

module.exports = Service;