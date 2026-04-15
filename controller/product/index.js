// const service=require("./service")
const product=require("./productschema")




const save=async(req,res)=>{
  
//  console.log(req.body);
  // var save=await product.saveproduct(req.body)
//  console.log(save);
 if(save){
  res.send({code:200,message:"saved"})
 }else{
  res.send({code:400,message:"not saved"})
 }
}

const getproduct=async(req,res)=>{
  let a=await product.getproduct(req.body)
  
  array1=a.milk;
  array2=a.sweets;
  array3=a.snack;
  array4=a.cakes;
  array5=a.icecream;
 
  let combinedArray = array1.concat(array2,array3,array4,array5);
  
  res.send({code:200,"message":combinedArray})
}

const update=async (req, res) => {
    // console.log(req.body);
    // let orderUpdate = await service.getproductschema({ productname:req.body.productname})
    // if (orderUpdate.length != 0) { 
      const updateproduct = await product.updateproductschema(req.body)
      // res.send(update);
      
    
     if (updateproduct) {
            res.send({ code: 200, Message: "Updated" })
       }
        else {
             res.send({ code: 400, Message: "something went wrong!!!" })
        }
    
    // else {
    //     res.send({ code: 400, Message: "Order is not found" })
    // }
  }

  const todelete= async(req,res)=>{
    // let deletedetail=await service.getproductschema({ productname:req.body.productname})
    // if(deletedetail.length==0){
      const detail=await product.deleteproductschema(req.body)
      if(detail){
         res.send({code:200,message:"deleted"})
      }
      else{
        res.send({code:400,message:"not deleted"})
      }
    }



module.exports={save,getproduct,update,todelete}