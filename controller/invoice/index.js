const service=require("./service")


const addInvoice=async(req,res)=>{
    let a=await service.addInvoice(req.body)
    // console.log(a);
    res.send({code:200,"message":a})
}

module.exports={addInvoice}