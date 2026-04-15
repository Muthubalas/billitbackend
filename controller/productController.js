
// service schema
const Product = require('../model/product_schema');
const Inventory = require('../model/inventory_schema');

// fetch the data from database
const listProduct = async (req,res)=>{

    try{
        const listserv = await Product.find();

        res.json({
            listserv,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeProduct = async (req,res) => {
    
    const Product_id = req.body.id;
    const Product_name = req.body.name;
    const Product_category = req.body.category;
    const Product_price = req.body.price;
    const Product_description = req.body.description;
    const Product_type = req.body.type;
  	const Product_quantity = req.body.quantity;
  
    try {
        const product = await Product.create({
            Product_id,
            Product_name,
            Product_category,
            Product_price,
            Product_description,
            Product_type,
          	Product_quantity
        })
    
        res.json({
            product
        });
        
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// fetch the unique member using ID
const findProduct = async (req,res)=>{
    
    try {
        const ProductID = req.params.id;

        const findProduct = await Product.findById(ProductID);

        res.json({
            findProduct
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the service
const updateProduct = async (req,res) => {
    const ProductID = req.params.id;

    const Product_id = req.body.id;
    const Product_name = req.body.name;
    const Product_category = req.body.category;
    const Product_price = req.body.price;
    const Product_quantity = req.body.quantity;
    const Product_description = req.body.description;
    const Product_type = req.body.type

    
    try {

        await Product.findByIdAndUpdate(ProductID, {
            Product_id,
            Product_name,
            Product_category,
            Product_price,
            Product_description,
            Product_type,
          	Product_quantity
        })
    
        const updateProduct = await Product.findById(ProductID);
    
        res.json({
            updateProduct
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// get categories by service name

const categorySearch = async (req,res)=>{

    const category_search = req.params.id;

    try {
        const details =  await Product.find({ Product_name: category_search });

        res.json({
            details
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// delete service
const deleteProduct = async (req,res)=>{

    const ProductID = req.params.id;

    try {
        const deleteProduct = await Product.findByIdAndDelete(ProductID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// get service ID
const Productid = async (req,res)=>{
    const count = await Product.countDocuments({});
    const prod_string = "PROD00";

    try {
        if(count == 0){
            res.json({
                ProductID:prod_string+"1",
            })
        }
        else{
            const lastDocument = await Product.findOne({}).sort({ createdAt: -1 });
            const ProductID_lastone = lastDocument.Product_id
            const match = ProductID_lastone.match(/\d+$/);
            const result = match ? match[0] : '';
            const ProductID = parseInt(result)+1;
            res.json({
                ProductID: prod_string+ProductID
            });
        }
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}


// add quantity 
const addQuantity = async (req,res) => {
    const ProductID = req.params.id;

    const Product_id = req.body.id;
    const Product_name = req.body.name;
    const Product_category = req.body.category;
    // const Product_price = req.body.price;
    var Product_quantity = req.body.quantity;
    // const Product_description = req.body.description;
    // const Product_type = req.body.type

    
    try {
       const product_count = await Product.find({Product_id})
      
      const test = parseInt(product_count[0].Product_quantity, 10);
      
      Product_quantity = parseInt(Product_quantity, 10)+test;
      
        await Inventory.create({
            Product_id,
            Product_name,
            Product_category,
            // Product_price,
            Product_quantity,
            // Product_description,
            // Product_type
        })

        await Product.findByIdAndUpdate(ProductID, {
            Product_id,
            Product_name,
            Product_category,
            // Product_price,
            Product_quantity,
            // Product_description,
            // Product_type
        })
    
        const updateProduct = await Product.findById(ProductID);
    
        res.json({
            updateProduct
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// edit quantity 
const editQuantity = async (req,res) => {
    const ProductID = req.params.id;

    const Product_id = req.body.id;
    const Product_name = req.body.name;
    const Product_category = req.body.category;
    // const Product_price = req.body.price;
    var Product_quantity = req.body.quantity;
    // const Product_description = req.body.description;
    // const Product_type = req.body.type

    
    try {

        await Product.findByIdAndUpdate(ProductID, {
            Product_id,
            Product_name,
            Product_category,
            // Product_price,
            Product_quantity,
            // Product_description,
            // Product_type
        })
    
        const updateProduct = await Product.findById(ProductID);
    
        res.json({
            updateProduct
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// total retail product
const TotalretailProduct = async (req,res)=>{

    try{
        const listproduct = await Product.find({ Product_type: "Retail" }).sort({ updatedAt: -1 });

        res.json({
            total:listproduct.length,
            listproduct,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// total retail product sock in
const RetailStockin = async(req,res)=>{
    try{
        const Listproduct = await Product.find({ Product_type: "Retail" }).sort({ createdAt: -1 });


        var total=0;
        for(i=0;i< Listproduct.length;i++){
            if(Listproduct[i].Product_quantity){
                total += parseInt(Listproduct[i].Product_quantity);
            }
            
        }
        res.json({
            total,
            Listproduct
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}

// least retail product sock in
const LeastStockretail = async(req,res)=>{
    try{
        const Least = await Product.find({ 
            Product_type: "Retail",
            Product_quantity: { $lt: 10 } 
        }).sort({ createdAt: -1 });;

        res.json({
            total:Least.length,
            Least,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}

// least Salon product sock in
const LeastStocksalon = async(req,res)=>{
    try{
        const Least = await Product.find({ 
            Product_type: "Salon",
            Product_quantity: { $lt: 10 } 
        }).sort({ createdAt: -1 });;

        res.json({
            total:Least.length,
            Least,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}



// total retail product sock in
const SalonStockin = async(req,res)=>{
    try{
        const Listsalonproduct = await Product.find({ Product_type: "Salon" }).sort({ updatedAt: -1 });


        var total=0;
        for(i=0;i< Listsalonproduct.length;i++){
            if(Listsalonproduct[i].Product_quantity){
                total += parseInt(Listsalonproduct[i].Product_quantity);
                console.log(Listsalonproduct[i].Product_quantity)
            }
            
        }
        
        res.json({
            total: total,
            Listsalonproduct
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}

// total salon product
const TotalsalonProduct = async (req,res)=>{

    try{
        const listproduct = await Product.find({ Product_type: "Salon" }).sort({ createdAt: -1 });

        res.json({
            total:listproduct.length,
            listproduct,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};
const Stockoutschema = require("../model/sockout_schema");
// stock out retail
const RetailStockout = async(req,res)=>{
try{
        const Listproduct = await Product.find({ Product_type: "Retail" }).sort({ createdAt: -1 });
        
        const Stockout =  await Stockoutschema.find({Product_type: "Retail"}).sort({ createdAt: -1 });
         
        var total=0;
        
        for(i=0;i< Listproduct.length;i++){
            total += parseInt(Listproduct[i].stockout);
        }
      
        const Total_stockout = [];
        for (let i = 0; i < Stockout.length; i++) {
            const name = await Product.find({ Product_id: Stockout[i].Product_id });
            if (name.length > 0) {
                const temp = name[0].Product_name;
              const extraField = {
                  "Product_id": Stockout[i].Product_id,
                  "Product_quantity": Stockout[i].Product_quantity,
                  "Product_type": Stockout[i].Product_type,
                  "Product_price":name[0].Product_price,
                "Product_name": name[0].Product_name,
                "createdAt":Stockout[i].createdAt,
                  // Add your extra field here
                  "Product_name": name[0].Product_name,
                  "Product_category":name[0].Product_category
                
              };
                Total_stockout.push(extraField);
            } 
        }
        //res.json({ testing,Stockout });
      
       res.json({
            total,
         	Stockout,
            Total_stockout,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}

// stock out retail
const SalonStockout = async(req,res)=>{
    try{
        const Listproduct = await Product.find({ Product_type: "Salon" }).sort({ createdAt: -1 });
        const Stockout =  await Stockoutschema.find({Product_type: "Salon"})

        var total=0;
        
        for(i=0;i< Listproduct.length;i++){
            total += parseInt(Listproduct[i].stockout);
        }
      
        const Total_stockout = [];
        for (let i = 0; i < Stockout.length; i++) {
            const name = await Product.find({ Product_id: Stockout[i].Product_id });
            if (name.length > 0) {
                const temp = name[0].Product_name;
              const extraField = {
                  "Product_id": Stockout[i].Product_id,
                  "Product_quantity": Stockout[i].Product_quantity,
                  "Product_type": Stockout[i].Product_type,
                  "Product_price":name[0].Product_price,
                "Product_name": name[0].Product_name,
                "createdAt":Stockout[i].createdAt,
                  // Add your extra field here
                  "Product_name": name[0].Product_name,
                  "Product_category":name[0].Product_category
                
              };
                Total_stockout.push(extraField);
            } 
        }
        //res.json({ testing,Stockout });
      
       res.json({
            total,
         	Stockout,
            Total_stockout,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}

// salon expense
const Salonexpense = async (req,res)=>{
    const ProductID = req.params.id;

    const Product_id = req.body.id;
    const Product_name = req.body.name;
    const Product_category = req.body.category;
    const Product_quantity = req.body.quantity;
    const Product_type = req.body.type;

    try {
      const findproduct =await Product.find({_id:ProductID})
      var final_quant = parseInt(findproduct[0].Product_quantity, 10)-parseInt(Product_quantity,10)
          
        await Product.findByIdAndUpdate(ProductID, {
            Product_id,
            Product_name,
            Product_category,
            Product_quantity:final_quant,
            stockout:Product_quantity
        });
        const Stockoutdetails = await Stockoutschema.create({
            Product_id,
            Product_quantity,
            Product_type,    
        })
        res.json({
            message:"success"
        })

    } catch (error) {
        res.send(500);
    }
}

// product ID search

const ProductIDsearch = async (req,res)=>{
    const Product_id = req.params.id;

      try{
        const Listproduct = await Product.find({ Product_id });
        
        res.json({
            Listproduct
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: error })
      }
}






module.exports = {
    listProduct,
    storeProduct,
    findProduct,
    updateProduct,
    deleteProduct,
    Productid,
    categorySearch,
    addQuantity,
    TotalretailProduct,
    TotalsalonProduct,
    RetailStockin,
    SalonStockin,
    LeastStockretail,
    LeastStocksalon,
    RetailStockout,
    SalonStockout,
    Salonexpense,
  ProductIDsearch,
  editQuantity 
};               



