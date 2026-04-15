const mongoose = require("mongoose");
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});
const User = mongoose.model("User", UserSchema);

const save=async(data)=>{
    const login=new User(data)
    const save=await login.save()
    return save;
}


const get=async(data)=>{
    let a;
     a=await User.aggregate([
    {$match:
        {name:data}
    }
    ])
    return a;
}


module.exports = {save,get};