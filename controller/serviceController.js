
// service schema
const Service = require('../model/service_schema');

// fetch the data from database
const listService = async (req,res)=>{
    const listserv = await Service.find();

    res.json({
        listserv,
    })
};

// store the data to database
const storeService = async (req,res) => {
    const service_id = req.body.id;
    const service_name = req.body.name;
    const service_gender = req.body.gender;
    const service_price = req.body.price;
    const service_description = req.body.description;

    const service = await Service.create({
        service_id,
        service_name,
        service_gender,
        service_price,
        service_description
    })

    res.json({
        service
    });
}

// fetch the unique member using ID
const findUser = async (req,res)=>{
    const serviceID = req.params.id;

    const findService = await Service.findById(serviceID);

    res.json({
        findService
    })
};

// updating the service
const updateService = async (req,res) => {
    const serviceID = req.params.id;

    const service_id = req.body.id;
    const service_name = req.body.name;
    const service_gender = req.body.gender;
    const service_price = req.body.price;
    const service_description = req.body.description;

    await Service.findByIdAndUpdate(serviceID, {
        service_id,
        service_name,
        service_gender,
        service_price,
        service_description
    })

    const updateService = await Service.findById(serviceID);

    res.json({
        updateService
    })
}

// delete service
const deleteservice = async (req,res)=>{
    const serviceID = req.params.id;

    const deleteService = await Service.findByIdAndDelete(serviceID);

    res.json({
        success:"deleted successfully"
    })
};

// get service ID
const serviceid = async (req,res)=>{
    const count = await Service.countDocuments({});
    const serv_string = "SER00";

    if(count == 0){
        res.json({
            serviceID:serv_string+"1",
        })
    }
    else{
        const lastDocument = await Service.findOne({}).sort({ createdAt: -1 });
        const serviceID_lastone = lastDocument.service_id
        const match = serviceID_lastone.match(/\d+$/);
        const result = match ? match[0] : '';
        const serviceID = parseInt(result)+1;
        res.json({
            serviceID: serv_string+serviceID
        });
    }
}

// get categories by service name

const categorySearch = async (req,res)=>{

    const category_search = req.params.id;

    try {
        const details =  await Service.find({ service_name: category_search });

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
    listService,
    storeService,
    findUser,
    updateService,
    deleteservice,
    serviceid,
    categorySearch
};               



