const Admin = require("../model/admin_schema");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");



const Login = async (req,res)=>{
    const name = req.body.email;
    const password = req.body.password;

    try {
        // find user 
    const admin = await Admin.findOne({name});
    if(!admin){
        return res.json({
            error:"Incorrect Username or Passward ",
        })
    }
    // compare the password 

    const passwordmatch = bcrypt.compareSync(password,admin.password);
    
    if(!passwordmatch){
        return res.json({
            error:"Incorrect Username or Passward",
        });
    }

    // correct credentials create JWT token
    const exp_time = Date.now() + 1000 * 60 * 24 * 30;
    const token = JWT.sign({
        sub:admin._id,
        exp:exp_time,
        role:admin.role,
    },"RMBILLIT")

    //res.cookie("Authorization", token)
    return res
      .cookie("Authorization", token, {
      		httpOnly: true, // This ensures that the cookie is only accessible by the server
            expires: new Date(exp_time), // Set the expiration time
            sameSite: "none", // Allow cross-site cookies for your Angular app
            secure: process.env.NODE_ENV === "production", // Set to true in production for secure cookies over HTTPS
    	})
      .json({message:"successfully logged in",token});
    

    } catch (error) {
        res.json({error});
    }
    
};

const Logout = async (req,res)=>{
    res
    .clearCookie("Authorization")
    .send(200);    
}

module.exports = {
    Login,
    Logout
    
};