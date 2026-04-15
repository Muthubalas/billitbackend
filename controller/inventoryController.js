// // inventory schema 

// const Inventory = require("../model/inventory_schema");

// // fetch the data from database
// const listInventory = async (req,res)=>{

//     try{
//         const listinv = await Inventory.find();

//         res.json({
//             listinv,
//         })
//       } catch(error) { 
//         res
//             .status(500)
//             .json({ message: "Service ERROR" })
//       }
// };

// // store the data to database
// const storeInventory = async (req,res) => {
    
//     const Product_id = req.body.id;
//     const Product_name = req.body.name;
//     const Product_category = req.body.category;
//     const Product_price = req.body.price;
//     const Product_quantity = req.body.quantity;
//     try {
//         const product = await Product.create({
//             Product_id,
//             Product_name,
//             Product_category,
//             Product_price,
//             Product_quantity
//         })
    
//         res.json({
//             product
//         });
        
//     } catch (error) {
//         res
//             .status(500)
//             .json({ message: "Service ERROR" })
//     }
// }