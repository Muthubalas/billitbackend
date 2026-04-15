const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
  id:String,
  name:  String,
   
  rate:  Number,
   
  category: String,
    
});

const productmodel = mongoose.model("Productlist", ProductSchema);
const ice=mongoose.model("icecream",ProductSchema);
const sweet = mongoose.model("sweet", ProductSchema);
const cake=mongoose.model("cake", ProductSchema);
const snacks=mongoose.model("snacks",ProductSchema);



// const saveproduct = async (data) => {
//   // Find the latest product with the highest custom ID
//   const latestProduct = await cake.findOne().sort({ id: -1 });

//   if (!latestProduct) {
//     // If there are no products in the database yet, start with 'AA01'
//     return 'CK01';
//   }

//   // Extract the numeric part of the ID and increment it
//   const numericPart = parseInt(latestProduct.id.substring(2), 10);
//   const nextNumericPart = numericPart + 1;

//   // Convert the incremented numeric part back to a string and pad with zeros
//   const nextId = `CK${nextNumericPart.toString().padStart(2, '0')}`;
// data.id=nextId;
// console.log(data.id);
// };

  





















const saveproduct=async(data)=>{
   console.log(data);
  if(data.category=="milk"){

    const latestProduct = await productmodel.findOne().sort({ id: -1 });

  
if (!latestProduct) {
  data.id = 'MK01'; // Default ID for the "milk" category
  const list=new productmodel(data)
   console.log(list);
    const save=await list.save();
    return save;
} else {
  const numericPart = parseInt(latestProduct.id.substring(2), 10);
  const nextNumericPart = numericPart + 1;
  const nextId = `MK${nextNumericPart.toString().padStart(2, '0')}`;
  data.id = nextId;
  const list=new productmodel(data)
   console.log(list);
    const save=await list.save();
    return save;
}


  // console.log(data.id);
// const count = await productmodel.countDocuments();
// const frontvalue = 'MK';
// const paddedCount = (count + 1).toString().padStart(2, '0');
// data.id = frontvalue + paddedCount;

  
}
if(data.category=="sweet"){

  const latestProduct = await sweet.findOne().sort({ id: -1 });

  if (!latestProduct) {
    // If there are no products in the database yet, start with 'AA01'
    data.id = 'SW01';
    const list=new sweet(data)
    const save=await list.save();
    return save;
  }
  else{

  

  // Extract the numeric part of the ID and increment it
  const numericPart = parseInt(latestProduct.id.substring(2), 10);
  const nextNumericPart = numericPart + 1;

  // Convert the incremented numeric part back to a string and pad with zeros
  const nextId = `SW${nextNumericPart.toString().padStart(2, '0')}`;
data.id=nextId;
const list=new sweet(data)
const save=await list.save();
return save;

  }
 
  // const count = await sweet.countDocuments();
  // const frontvalue = 'SW';
  // const paddedCount = (count + 1).toString().padStart(2, '0');
  // data.id = frontvalue + paddedCount;
  
  
    
  }
  if(data.category=="snacks"){
    const latestProduct = await snacks.findOne().sort({ id: -1 });

    if (!latestProduct) {
   data.id='SN01';
      const list=new sweet(data)
      const save=await list.save();
      return save;
    }
    else{
  
   
    const numericPart = parseInt(latestProduct.id.substring(2), 10);
    const nextNumericPart = numericPart + 1;
  
    const nextId = `SN${nextNumericPart.toString().padStart(2, '0')}`;
  data.id=nextId;
    // const count = await snacks.countDocuments();
    // const frontvalue = 'SN';
    // const paddedCount = (count + 1).toString().padStart(2, '0');
    // data.id = frontvalue + paddedCount;
    
      const list=new snacks(data)
      const save=await list.save();
      return save;
    } 
    }
    if(data.category=="cake"){
      const latestProduct = await cake.findOne().sort({ id: -1 });

      if (!latestProduct) {
      
        data.id='CK01';
        const list=new cake(data)
       
      
       
        const save=await list.save();
        return save;
        
      }
    else{
      
      const numericPart = parseInt(latestProduct.id.substring(2), 10);
      const nextNumericPart = numericPart + 1;
    
      
      const nextId = `CK${nextNumericPart.toString().padStart(2, '0')}`;
    data.id=nextId;
    const list=new cake(data)
       
      
       
        const save=await list.save();
        return save;
        
      // const count = await cake.countDocuments();
      // const frontvalue = 'CK';
      // const paddedCount = (count + 1).toString().padStart(2, '0');
      // data.id = frontvalue + paddedCount;
    }
        
      }
      if(data.category=="ice cream"){
        const latestProduct = await ice.findOne().sort({ id: -1 });

        if (!latestProduct) {
        
        data.id='IC01';
        const list=new ice(data)
         
        
        // console.log(list);
        const save=await list.save();
        return save;
        }
        else{
      
       
        const numericPart = parseInt(latestProduct.id.substring(2), 10);
        const nextNumericPart = numericPart + 1;
      
       
        const nextId = `IC${nextNumericPart.toString().padStart(2, '0')}`;
      data.id=nextId;
        // const count = await ice.countDocuments();
        // const frontvalue = 'IC';
        // const paddedCount = (count + 1).toString().padStart(2, '0');
        // data.id = frontvalue + paddedCount;
        
          const list=new ice(data)
         
        
          // console.log(list);
          const save=await list.save();
          return save;
          
        }
      }
      
else{
      return false;
}

}

const getproduct = async (req,res)=>{
    let milk = await productmodel.find({});
    let sweets= await sweet.find({});
    let snack= await snacks.find({});
    let cakes=await cake.find({})
    let icecream=await ice.find({})
    // console.log(icecream);
   
    return   {milk,sweets,snack,cakes,icecream};
   
}

 const updateproductschema=async(data)=>{
      try{
       b=await productmodel.updateMany(
          {"id":data.id},
   
          {$set:{"name":data.name,"rate":data.rate,
                  "category":data.category}},
            {new:true}
   
       );
       c=await sweet.updateMany(
        {"id":data.id},
 
        {$set:{"name":data.name,"rate":data.rate,
                "category":data.category}},
          {new:true}
 
     );
     d=await snacks.updateMany(
      {"id":data.id},

      {$set:{"name":data.name,"rate":data.rate,
              "category":data.category}},
        {new:true}

   );
   e=await cake.updateMany(
    {"id":data.id},

    {$set:{"name":data.name,"rate":data.rate,
            "category":data.category}},
      {new:true}

 );
 f=await ice.updateMany(
  {"id":data.id},

  {$set:{"name":data.name,"rate":data.rate,
          "category":data.category}},
    {new:true}

);
       return {b,c,d,e,f};
   
       }
       
       catch(err){
           return false;
       }
   }

    const deleteproductschema=async(data)=>{
    try{
        c=await productmodel.deleteMany({
          "name":data.name
        });
        d=await sweet.deleteMany({
          "name":data.name
        });
        e=await cake.deleteMany({
          "name":data.name
        });
        f=await snacks.deleteMany({
          "name":data.name
        });
        g=await ice.deleteMany({
          "name":data.name
        });
        return {c,d,e,f,g};
    }
    catch(err){
        return false;
    }
}

module.exports={saveproduct,getproduct,updateproductschema,deleteproductschema}


