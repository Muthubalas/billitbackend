const { model } = require("mongoose");
const Order=require("./orderschema")

const saveInvoice = async(data)=>{
    // try {
    //     let products = [];
    //     console.log(req.body.pro)
    //     for(let i=0; i<req.body.pro.length; i++){
    //         if(req.body.pro[i].id){
    //             products.push({
    //                 id: req.body.pro[i].id,
    //                 name: req.body.pro[i].name,
    //                 rate: req.body.pro[i].price,
    //                 qunatity: req.body.pro[i].quantity,
    //                 amount: req.body.pro[i].quantity * req.body.pro[i].price
    //             })
               
    //         }   
    //     }

    //     date=new Date(req.body.date);
       
    //     Order.create({
    //         number: req.body.number,
    //         name: req.body.customer,
    //         phone: req.body.phone,
    //         orderAmount: req.body.orderAmount,
    //         totalAmount: req.body.totalAmount,
    //         // let a=gst/2;
    //         sgst: req.body.cgst,
    //         cgst: req.body.sgst,
    //         payMode: req.body.payMode,
    //         products,
    //         date:date,
    //         time: req.body.time
    //     })
    //     const list=new Order(data)
    //     const save=await list.save();
    //     return save;
    //     console.log(products);
    //     console.log(save);
    //     return Order;
    //     return res.send("success");
    // } catch (e) {
    //     console.log(e.message)
    //     return false
    // }
console.log(data);

    try{

      const inv=await Order.find({"number":data.number})
      // const update=await Order.updateMany({"number":data.number},
      //   {$set:{
      // "customername":data.customername,
      //   "phone":data.phone,
      //   "products":data.items,
      //   "orderAmount":data.orderAmount,
      //   "sgst":gst,
      //   "cgst":gst,
      //   "discount":data.discount,
      //   "totalItem":data.totalitem,
      //   "totalQuantity":data.totalquantity,
      //   "discount":data.discount,
      //   "totalAmount":data.totalAmount,
      //   "payMode":data.payMode,
      // }
      // }, {new:true})
      // if(inv.length==0 ){
      const order=new Order(data);
      const save=await order.save()
      return save;
    // }
    // else{
    //   return false;
    // }
  }
    catch(err){
      return save;
    }
   

}


const list = async(data,req)=>{
  let range;
  // try{
  console.log(data);
    from=data.from;
    to=data.to
    // console.log(from);
  
  
  if(data.from && data.to){
   
    range=await Order.aggregate([
      {$match:{date:{$gte:from,$lte:to}}}
    ])
   
    return range;
  }
  else{
   
    return false
  }
}
const getlist=async(data)=>{
  let listitem=await Order.find({})
  return listitem;
}

const getm = async (data,req) => {
  // const monthMap = {
  //   January: "01",
  //   February: "02",
  //   March: "03",
  //   April: "04",
  //   May: "05",
  //   June: "06",
  //   July: "07",
  //   August: "08",
  //   September: "09",
  //   October: "10",
  //   November: "11",
  //   December: "12",
  // };
  const year=data.year;
  console.log(year);
  const month=data.month;
  console.log(month);

  // const { month } = req.body; // Assuming you're getting month and year from the request body

  // const monthNumber = monthMap[month]; // Convert month name to the corresponding number

  // const startDate = new Date(`${year}-${monthNumber}-01`);
  // console.log(startDate);

  // const endDate = new Date(`${year}-${parseInt(monthNumber, 10) + 1}-01`);
  // console.log(endDate);

//   if(startDate && endDate){
//         const results = await Order.aggregate(  [{
//           $match: {
//             "date": {
//               $gte: startDate,
//               $lt: endDate,
//             }
//           },
//         },
//           {
//             $count:"date"
//           }]);
//         return results;
//         }
       
//          else{
//           const results = await Order.find().count();
//           return results;
    
//       }
// };

// console.log(data);

//   const year=data.year;
//   console.log(year);
//   const month=data.month;
//   console.log(month);

  const startDate = new Date(`${year}-${month}-01`);
  console.log(startDate);
  const endDate = new Date(`${year}-${parseInt(month, 10) + 1}-01`);
  console.log(endDate);

  // const pipeline = [
  //   {
  //     $match: {
  //       "date": {
  //         $gte: startDate,
  //         $lt: endDate,
  //       }
  //     },
  //   },
  //     {
  //       $count:"date"
  //     }
  
  // ];

  // try {
    if(startDate=="" && endDate==""){
    const results = await Order.aggregate(  [{
      $match: {
        "date": {
          $gte: startDate,
          $lt: endDate,
        }
      },
    },
      {
        $count:"date"
      }]);
    return results;
    }
   
     else{
      const results = await Order.find().count();
      return results;

  }
  }

  // try {
  //   if(pipeline){
  //   const results = await Order.aggregate(pipeline);
  //   return results;
  //   }
  //   // else{
  //   //   const results = await Order.find().count();
  //   //   return results;
  //   // }
  //   // res.status(200).json(results); // Send the March month data in the response
  // } catch (error) {
  //   return false;
  //   // res.status(500).json({ error: "Internal Server Error" });
  // }







// var months = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December"
// ];

// var date = new Date();
// var monthIndex = date.getMonth();
// var monthName = months[monthIndex];
// // console.log(monthName); // This will log the current month's name to the console





module.exports={saveInvoice,
  list,getm,getlist
}

