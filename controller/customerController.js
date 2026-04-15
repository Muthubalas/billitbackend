
// customer schema
const Customer = require("../model/customer_schema");

// fetch the data from database
const listCustomer = async (req,res)=>{

    try{
        const listuser = await Customer.find();

        res.json({
            listuser,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeCustomer = async (req,res) => {
    
    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const customer_id = req.body.customer_id;
    const membership_no = req.body.membership_no;
    const gender = req.body.gender;
    const address = req.body.address;
    const  email = req.body.email;

    const insta_id = req.body.insta_id;
    const date = req.body.date;
    try {
        const customer = await Customer.create({
           customer_name,
            customer_phone,
            customer_id,
            membership_no,
            gender,
            address,
            email,
            insta_id,
            date
        })
    
        res.json({
            customer
        });
        
    } catch (error) {
        // 
        if (error.code === 11000) {
            // Extract the duplicate key value from the error message
            const duplicateKey = Object.keys(error.keyPattern)[0];
            res
                .status(500)
                .json({ message: duplicateKey+" already exists." })
            

          } else {
            // Log other errors
            res
            .status(500)
                .json({message: 'Error adding user: '+error});
            
          }
    }
}

// fetch the unique member using ID
const findCustomer = async (req,res)=>{
    
    try {
        const customerID = req.params.id;

        const findcustomer = await Customer.findById(customerID);

        res.json({
            findcustomer
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the customer
const updateCustomer = async (req,res) => {
    const customertID = req.params.id;

    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const customer_id = req.body.customer_id;
    const membership_no = req.body.membership_no;
    const gender = req.body.gender;
    const address = req.body.address;
    const email = req.body.email;
    const insta_id = req.body.insta_id;
    const date = req.body.date;

    
    try {

        await Customer.findByIdAndUpdate(customertID, {
            customer_name,
            customer_phone,
            customer_id,
            membership_no,
            gender,
            address,
            email,
            insta_id,
            date
        })
    
        const updatecustomer = await Customer.findById(customertID);
    
        res.json({
            updatecustomer
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}
// update customer using phone number
const updateCustomerPhone = async (req,res) => {
    const customertID = req.params.id;

    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const customer_id = req.body.customer_id;
    const membership_no = req.body.membership_no;
    const gender = req.body.gender;
    const address = req.body.address;
    const email = req.body.email;
    const insta_id = req.body.insta_id;
    const date = req.body.date;

    
    try {

        const updatecustomer = await Customer.findOneAndUpdate({ customer_phone: customertID }, {
            customer_name,
            customer_phone,
            customer_id,
            membership_no,
            gender,
            address,
            email,
            insta_id,
            date
        },{ new: true })
    
        // const updatecustomer = await Customer.findOneAndUpdate(customertID);
    
        res.json({
            updatecustomer
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: error })
    }
}

// delete customer
const deleteCustomer = async (req,res)=>{

    const customerID = req.params.id;

    try {
        const deleteCustomer = await Customer.findByIdAndDelete(customerID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// get customer ID
const Customerid = async (req,res)=>{
    const count = await Customer.countDocuments({});
    const prod_string = "MRV00";
    console.log(count)
    try {
        if(count == 0){
            res.json({
                CustomerID:prod_string+"1",
            })
        }
        else{
            const lastDocument = await Customer.findOne({}).sort({ createdAt: -1 });
            const CustomerID_lastone = lastDocument.customer_id
            const match = CustomerID_lastone.match(/\d+$/);
            const result = match ? match[0] : '';
            const CustomerID = parseInt(result)+1;
            res.json({
                CustomerID: prod_string+CustomerID
            });
        }
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// get user by phone number

const customerDetail = async (req,res)=>{

    const customer_phone = req.params.id;

    try {
        const details =  await Customer.findOne({ customer_phone: customer_phone });

        res.json({
            details
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};


module.exports = {
    listCustomer,
    storeCustomer,
    findCustomer,
    updateCustomer,
    deleteCustomer,
    Customerid,
    customerDetail,
    updateCustomerPhone
};               



