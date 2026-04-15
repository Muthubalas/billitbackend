const JWT = require("jsonwebtoken");
const Admin = require("../model/admin_schema");


const requireAuth = async (req,res, next)=>{
    try {
        // read token 
        const token = req.cookies.Authorization;

        // decode the token
        const decode = JWT.verify(token,"RMBILLIT")
        console.log(decode)
        // find user using id

        const admin = await Admin.findById(decode.sub)

        if(!admin){
            return res.send(401);
        }
        res.admin = admin;
        next();
    } catch (error) {
        res.send(401)
    }
} 

module.exports = requireAuth;