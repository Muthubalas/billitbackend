const Staff = require("../model/staff_schema")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getStaff = async (req, res)=>{
    
    try {
        const liststaff = await Staff.find();
        res.json({
            total:liststaff.length,
            liststaff
        })
    } catch (error) {
        res
        .status(500)
        .json({
            message:"this is the server error"+error
        })
    }
}

// store staff

const storeStaff = async (req,res)=>{
    var profile_pic = null;
    if(req.file != null){
        profile_pic = req.file.filename;
    }
    // console.log(profile_pic)
    
    const name = req.body.name;
    const gender = req.body.gender;
    const date_of_joining = req.body.date_of_joining;
    const designation = req.body.designation;
    const employee_id = req.body.employee_id;
    const blood_group = req.body.blood_group;
    const phone = req.body.phone;
    const address = req.body.address;
    const emergency_contact = req.body.emergency_contact;
    const email = req.body.email;
    const ID_proof_no = req.body.idproofno;
    const ID_proof = req.body.idproof;
    const initial = req.body.initial;
    const submitted = req.body.submitted;
    try {
        const store = await Staff.create({
            profile_pic,
            name,
            gender,
            date_of_joining,
            designation,
            employee_id,
            blood_group,
            phone,
            address,
            emergency_contact,
            email,
            ID_proof_no,
            ID_proof,
            initial,
            submitted

        })

        res.json({
            store
        })
    } catch (error) {
        res.json({
            error:error
        })
    }
}

// edit 
const editstaff = async(req,res) =>{
    const ID = req.params.id;
    try {
        const staffdetails = await Staff.findById(ID);
        res.json({
            staffdetails
        })
    } catch (error) {
        res.sendStatus(500);
    }

}

// update
const updatestaff = async(req,res)=>{
    // var profile_pic = null;
    if(req.file != null){
        var profile_pic = req.file.filename;
    }
    const update_id = req.params.id;
    // const profile_pic = req.file.filename;
    const name = req.body.name;
    const gender = req.body.gender;
    const date_of_joining = req.body.date_of_joining;
    const designation = req.body.designation;
    const employee_id = req.body.employee_id;
    const blood_group = req.body.blood_group;
    const phone = req.body.phone;
    const address = req.body.address;
    const emergency_contact = req.body.emergency_contact;
    const email = req.body.email;
    const ID_proof_no = req.body.idproofno;
    const ID_proof = req.body.idproof;
    const initial = req.body.initial;
    const submitted = req.body.submitted;
    

    try {
        const updated_data = await Staff.findByIdAndUpdate(update_id,{
            profile_pic,
            name,
            gender,
            date_of_joining,
            designation,
            employee_id,
            blood_group,
            phone,
            address,
            emergency_contact,
            email,
            ID_proof_no,
            ID_proof,
            initial,
          submitted
        });
        const staffdata = await Staff.findById(update_id);
        res.json({
            staffdata,
        });
    } catch (error) {
        res
        .status(500)
        .json({
            error
        });
    }
}

// delete staff
const deletestaff = async(req,res)=>{
    const ID = req.params.id;
    try {
        const editdata = await Staff.findByIdAndRemove(ID);
        const get_data = await Staff.find({});
        res.json({
            get_data,
        })
    } catch (error) {
        res.sendStatus(500);
    }
}

// get staff ID
const Staffid = async (req,res)=>{
    const count = await Staff.countDocuments({});
    const staff_string = "MRVS00";

    if(count == 0){
        res.json({
            staffID:staff_string+"1",
        })
    }
    else{
        const lastDocument = await Staff.findOne({}).sort({ createdAt: -1 });
        const staffID_lastone = lastDocument.employee_id
        const match = staffID_lastone.match(/\d+$/);
        const result = match ? match[0] : '';
        const staffID = parseInt(result)+1;
        res.json({
            staffID: staff_string+staffID
        });
    }
}

// total male satff
const Malestaff = async (req,res)=>{
    try {
        const staff = await Staff.find({
            gender:"Male"
        })
        res.json({
            total:staff.length,
            staff
        });
    } catch (error) {
        res.send(500).json({error})
    }
}

// total female satff
const Femalestaff = async (req,res)=>{
    try {
        const staff = await Staff.find({
            gender:"Female"
        })
        res.json({
            total:staff.length,
            staff
        });
    } catch (error) {
        res.send(500).json({error})
    }
}

// total staff 




module.exports = {
    getStaff,
    storeStaff,
    editstaff,
    updatestaff,
    deletestaff,
    Staffid,
    Malestaff,
    Femalestaff

}