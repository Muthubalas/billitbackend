const service=require("./service")
// const bcrypt=require("bcrypt")


const savelogin=async(req,res)=>{
    // var password=req.body.password
    
    // const salt=await bcrypt.genSalt(10);
    // const hashpass=await bcrypt.hash(password,salt)
    // req.body.password=hashpass;
    let savelogins=await service.save(req.body)
    res.send({code:200,message:savelogins})
}


const getuser=async(req,res)=>{
    var name=req.body.name;
   var password=req.body.password;
   let val=await service.get(name)

   if(val.length==0){
       res.send({code:400,message:"orgname is not match"})
   }
   else{
       if(password==val[0].password){
           res.send({code:200,message:"login successfull"})
       }
       else{
           res.send({code:400,message:"password is not match"})
       }
   }

}
module.exports={savelogin,getuser}