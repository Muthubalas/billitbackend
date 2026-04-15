const service=require("./service")

const saveinvoice=async(req,res)=>{
    
    var date=new Date()
    // console.log(date);
//   console.log(req.body);
//    if(req.body){
//     let products=[{
      
//         name:req.body.name,
//         rate:req.body.rate,
//         quantity:req.body.quantity,
//         amount:req.body.rate*req.body.quantity
//     }]

    let gst=req.body.gst/2;

    const val={
        number:req.body.number,
        customername:req.body.customername,
        phone:req.body.phone,
        products:req.body.items,
        orderAmount:req.body.orderAmount,
        sgst:gst,
        cgst:gst,
        discount:req.body.discount,
        totalItem:req.body.totalitem,
        totalQuantity:req.body.totalquantity,
        discount:req.body.discount,
        totalAmount:req.body.totalAmount,
        payMode:req.body.payMode,
        date:date,
        time:req.body.time
    }
    console.log(val);
if(val){
    const save=await service.saveInvoice(val)
    
    res.send({code:200,message:"saved",save:save})
   }else{
    res.send({code:400,message:"not saved"})
   }
}



const listinvoice=async(req,res)=>{
    // console.log(req.body);
//     var from=new Date(req.body.date)
//    var to=new Date(req.body.date)
// console.log(req.body);
    req.body.from=new Date(req.body.from)
    req.body.to=new Date(req.body.to)
    let get=await service.list(req.body)
    console.log(get);
    let arr=[];

  for(let i=0;i<get.length;i++){
    var date=get[i].date.toLocaleDateString();
    // console.log(date);
    arr.push({
        number:get[i].number,
        customername:get[i].customername,
        phone:get[i].phone,
        products:get[i].products,
        orderAmount:get[i].orderAmount,
        sgst:get[i].sgst,
        cgst:get[i].cgst,
        totalItem:get[i].totalItem,
        totalQuantity:get[i].totalQuantity,
        discount:get[i].discount,
        totalAmount:get[i].totalAmount,
        payMode:get[i].payMode,
        date:date,
        time:get[i].time

    })
    // console.log(arr);
    
  }
  res.send({code:200,message:arr})

    // console.log(get);
    

}
const getlist=async(req,res)=>{
    let getdet=await service.getlist( req.body);
    console.log(getdet);
//     for(let i=0;i<getdet[i].length;i++){
//     var date=getdet.date.toLocaleDateString();
//     arrlist.push({
//         number:getdet[i].number,
//         customername:getdet[i].customername,
//         phone:getdet[i].phone,
//         products:getdet[i].products,
//         orderAmount:getdet[i].orderAmount,
//         sgst:getdet[i].sgst,
//         cgst:getdet[i].cgst,
//         totalItem:getdet[i].totalItem,
//         totalQuantity:getdet[i].totalQuantity,
//         discount:getdet[i].discount,
//         totalAmount:getdet[i].totalAmount,
//         payMode:getdet[i].payMode,
//         date:date,
//         time:getdet[i].time

//     })
// }
    res.send({code:200,message:getdet})
}
const getm=async(req,res)=>{
    // console.log(req.body);
    // req.body.month=req.body.month;
   req.body.month = req.body.month;
   req.body.year = req.body.year;
    console.log(req.body.month,req.body.year);
    let get1=await service.getm( req.body);
    res.send({code:200,"message":get1})

}
// var months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December"
//   ];
  
//   var date = new Date();
//   var monthIndex = date.getMonth();
//   var monthName = months[monthIndex];
//   console.log(monthName); // This will log the current month's name to the console
  
module.exports={saveinvoice,listinvoice,getlist
,getm}