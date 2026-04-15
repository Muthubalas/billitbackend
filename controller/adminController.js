
// customer schema

const Admin = require("../model/admin_schema");
const bcrypt = require("bcrypt");

// fetch the data from database
const listAdmin = async (req,res)=>{

    try{
        const listadmin = await Admin.find();

        res.json({
            listadmin,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeAdmin = async (req,res) => {
    
    const name = req.body.name;
    const phone = req.body.phone;
    const email = req.body.email;
    const new_password = req.body.password;
    const password = bcrypt.hashSync(new_password, 10);
    const role = req.body.role;
    
    try {
        const customer = await Admin.create({
            name,
            phone,
            email,
            password,
            role
        })
    
        res.json({
            customer
        });
        
    } catch (error) {
        if (error.code === 11000) {
                // Extract the duplicate key value from the error object
                const duplicateValue = error.keyValue.name;

                // Send a custom response with the duplicate key value
                res.status(409).json({
                    message: "Username already exists",
                });
            } else {
                // Handle other types of errors
                res.status(500).json({ message: error });
            }
    }
}

// fetch the unique member using ID
const findAdmin = async (req,res)=>{
    
    try {
        const adminID = req.params.id;

        const findadmin = await Admin.findById(adminID);

        res.json({
            findadmin
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the customer
const updateAdmin = async (req,res) => {
    const admintID = req.params.id;

    const name = req.body.name;
    const phone = req.body.phone;
    const email = req.body.email;
    const role = req.body.role;
    if(req.body.password != null){
        const new_password = req.body.password;
        const password = bcrypt.hashSync(new_password, 10);
        try {

            await Admin.findByIdAndUpdate(admintID, {
                name,
                phone,
                email,
                password,
                role
            })
        
            const updateadmin = await Admin.findByIdAndUpdate(admintID);
        
            res.json({
                updateadmin
            })
    
        } catch (error) {
            if (error.code === 11000 && error.codeName === "DuplicateKey") {
                // Extract the duplicate key value from the error object
                const duplicateValue = error.keyValue.name;

                // Send a custom response with the duplicate key value
                res.status(409).json({
                    message: "Username is already exist",
                });
            } else {
                // Handle other types of errors
                res.status(500).json({ message: error });
            }
        }
    }
    else{
        try {

            await Admin.findByIdAndUpdate(admintID, {
                name,
                phone,
                email,
                role
                
            })
        
            const updateadmin = await Admin.findById(admintID);
        
            res.json({
                updateadmin
            })
    
        } catch (error) {
            res
                .status(500)
                .json({ message: "Service ERROR" })
        }
    }
    

    
    
}

// delete customer
const deleteAdmin = async (req,res)=>{

    const adminID = req.params.id;

    try {
        const deleteadmin = await Admin.findByIdAndDelete(adminID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};



module.exports = {
    listAdmin,
    storeAdmin,
    findAdmin,
    updateAdmin,
    deleteAdmin,
};               



