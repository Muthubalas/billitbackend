
const ProductbillingSchema = require("../model/prodbill_schema");
const ServiceBillingSchema = require("../model/serbill_schema");
const CustomerSchema = require("../model/customer_schema");



// fetch the data from database
const Totalnoofbills = async (req,res)=>{
    const currentDate = new Date();
  const startDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the current day
  const endDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the next day
  endDate.setDate(endDate.getDate() + 1);
  
const current_Date = new Date().toISOString().split('T')[0];

  try {

    const service_bill = await ServiceBillingSchema.find({
    	date: { $eq: current_Date }
    });

    const product_bill = await ProductbillingSchema.find({
       date: { $eq: current_Date }
    });

    const resultArray = [
        { type: 'service', data: service_bill },
        { type: 'product', data: product_bill }
    ];
  
    const totalCount = service_bill.length + product_bill.length;

    res.json({
      totalCount,
      results: resultArray
    });

  } catch (error) {
    res.status(500).json({ error: error });
  }
};

// fetch the data from database
const Totalnoofcustomer = async (req,res)=>{
  const currentDate = new Date();
const startDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the current day
const endDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the next day
endDate.setDate(endDate.getDate() + 1);

const current_Date = new Date().toISOString().split('T')[0];  
  
try {

  const todaycustomer = await CustomerSchema.find({
    createdAt: { $gte: startDate, $lt: endDate },
  });


  res.json({
    totalCount:todaycustomer.length,
    results: todaycustomer
  });

} catch (error) {
  res.status(500).json({ error: error });
}
};

// total on of sales
const TotalDaynoofsales = async(req,res)=>{
  try {
    const currentDate = new Date();
    const startDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the current day
    const endDate = new Date(currentDate.toISOString().split('T')[0]); // Set to the beginning of the next day
    endDate.setDate(endDate.getDate() + 1);
    
    const current_Date = new Date().toISOString().split('T')[0];  

    const service_bill = await ServiceBillingSchema.find({
      date: { $eq: current_Date }
    });

    const product_bill = await ProductbillingSchema.find({
        date: { $eq: current_Date }
    });


    var totalservicesales = 0;
    for(i=0;i<service_bill.length;i++){
      if(service_bill[i].total){
        totalservicesales += parseInt(service_bill[i].total);
      }
    }
    var totalproductsales = 0;
    for(i=0;i<product_bill.length;i++){
      if(product_bill[i].total){
        totalproductsales += parseInt(product_bill[i].total);
      }
    }
    const resultArray = [
        { type: 'service', data: service_bill },
        { type: 'product', data: product_bill}
    ];

    res.json({
      total:totalservicesales+totalproductsales,
      resultArray
    });
  } catch (error) {
    res.send(500).json({error})
  }
}

const Totalnoofservice = async (req,res)=>{
      	const today = new Date(); // Get today's date
    	const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()); // Set the start of today
    	const endOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1); // Set the end of today
  
  const current_Date = new Date().toISOString().split('T')[0];  
  
  
  try {
    const totalservice = await ServiceBillingSchema.aggregate([
      {
        $match: {
          date: { $eq: current_Date } // Filter data for today
        }
      },
      {
        $project: {
          service_details: 1,
          numberOfServiceDetails: { $size: "$service_details" }
        }
      }
    ]);
  
    // Calculate the total sum of numberOfServiceDetails
    const total = totalservice.reduce((acc, item) => acc + item.numberOfServiceDetails, 0);
  
    res.json({ 
      	total,
    	totalservice
    });
  
  } catch (error) {
    res.json({ error });
  }
}

const MonthSale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  
    const service_bill = await ServiceBillingSchema.find({
      date: {
    $gte: startOfMonth.toISOString().split('T')[0], // Start of the current month
    $lte: endOfMonth.toISOString().split('T')[0]  // End of the current month
  }
    });
  
    const product_bill = await ProductbillingSchema.find({
      date: {
    $gte: startOfMonth.toISOString().split('T')[0], // Start of the current month
    $lte: endOfMonth.toISOString().split('T')[0]  // End of the current month
  }
    });
  
    var totalservicesales = 0;
    for (let i = 0; i < service_bill.length; i++) {
      if (service_bill[i].total) {
        totalservicesales += parseInt(service_bill[i].total);
      }
    }
  
    var totalproductsales = 0;
    for (let i = 0; i < product_bill.length; i++) {
      if (product_bill[i].total) {
        totalproductsales += parseInt(product_bill[i].total);
      }
    }
  
    const resultArray = [
      { type: 'service', data: service_bill },
      { type: 'product', data: product_bill }
    ];
  
    res.json({
      total: totalservicesales + totalproductsales,
      resultArray
    });
  } catch (error) {
    res.status(500).json({ error });
  }
  
}

const YearSale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1);
    const endOfYear = new Date(currentDate.getFullYear() + 1, 0, 0);
  
    const service_bill = await ServiceBillingSchema.find({
      createdAt: { $gte: startOfYear, $lt: endOfYear }
    });
  
    const product_bill = await ProductbillingSchema.find({
      createdAt: { $gte: startOfYear, $lt: endOfYear }
    });
  
    var totalservicesales = 0;
    for (let i = 0; i < service_bill.length; i++) {
      if (service_bill[i].total) {
        totalservicesales += parseInt(service_bill[i].total);
      }
    }
  
    var totalproductsales = 0;
    for (let i = 0; i < product_bill.length; i++) {
      if (product_bill[i].total) {
        totalproductsales += parseInt(product_bill[i].total);
      }
    }
  
    const resultArray = [
      { type: 'service', data: service_bill },
      { type: 'product', data: product_bill }
    ];
  
    res.json({
      total: totalservicesales + totalproductsales,
      resultArray
    });
  } catch (error) {
    res.status(500).json({ error });
  }
  
  
}

const TotalSale = async (req,res)=>{
  try {

  
    const service_bill = await ServiceBillingSchema.find();
  
    const product_bill = await ProductbillingSchema.find();
  
    var totalservicesales = 0;
    for (let i = 0; i < service_bill.length; i++) {
      if (service_bill[i].total) {
        totalservicesales += parseInt(service_bill[i].total);
      }
    }
  
    var totalproductsales = 0;
    for (let i = 0; i < product_bill.length; i++) {
      if (product_bill[i].total) {
        totalproductsales += parseInt(product_bill[i].total);
      }
    }
  
    const resultArray = [
      { type: 'service', data: service_bill },
      { type: 'product', data: product_bill }
    ];
  
    res.json({
      total: totalservicesales + totalproductsales,
      resultArray
    });
  } catch (error) {
    res.status(500).json({ error });
  }
  
  
}

const Daywisemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
    const endOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 1);
  
    const maleCustomers = await CustomerSchema.find({
      gender: 'Male',
      createdAt: { $gte: startOfDay, $lt: endOfDay }
    });
  
    res.json({ 
      total:maleCustomers.length,
      maleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const Daywisefemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
    const endOfDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 1);
  
    const maleCustomers = await CustomerSchema.find({
      gender: 'Female',
      createdAt: { $gte: startOfDay, $lt: endOfDay }
    });
  
    res.json({ 
      total:maleCustomers.length,
      maleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const MonthSalewisemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  
    const maleCustomers = await CustomerSchema.find({
      gender: 'Male',
      createdAt: { $gte: startOfMonth, $lt: endOfMonth }
    });
  
    res.json({ 
      total: maleCustomers.length,
      maleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const MonthSalewisefemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  
    const maleCustomers = await CustomerSchema.find({
      gender: 'Female',
      createdAt: { $gte: startOfMonth, $lt: endOfMonth }
    });
  
    res.json({ 
      total: maleCustomers.length,
      maleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const YearSalewisemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1);
    const endOfYear = new Date(currentDate.getFullYear() + 1, 0, 0);
  
    const femaleCustomers = await CustomerSchema.find({
      gender: 'Male',
      createdAt: { $gte: startOfYear, $lt: endOfYear }
    });
  
    res.json({ 
      total: femaleCustomers.length,
      femaleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const YearSalewisefemale = async (req,res)=>{
  try {
    const currentDate = new Date();
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1);
    const endOfYear = new Date(currentDate.getFullYear() + 1, 0, 0);
  
    const femaleCustomers = await CustomerSchema.find({
      gender: 'Female',
      createdAt: { $gte: startOfYear, $lt: endOfYear }
    });
  
    res.json({ 
      total: femaleCustomers.length,
      femaleCustomers 
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

const Lastfivedata = async (req,res)=>{
	try {
    // Fetch last 3 records in ServiceBillingSchema
    const lastThreeServices = await ServiceBillingSchema.find()
      .sort({ createdAt: -1 }) // Assuming there's a 'createdAt' field
      .limit(3)
      .exec();

    // Fetch last 2 records in ProductbillingSchema
    const lastTwoProducts = await ProductbillingSchema.find()
      .sort({ createdAt: -1 }) // Assuming there's a 'createdAt' field
      .limit(2)
      .exec();

    // Sending both responses in a single variable
    const response = {
      lastThreeServices,
      lastTwoProducts
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  
	}
  
}  


module.exports = {
    Totalnoofbills,
    Totalnoofcustomer,
    TotalDaynoofsales,
    Totalnoofservice,
    MonthSale,
    YearSale,
    Daywisemale,
    Daywisefemale,
    MonthSalewisemale,
    MonthSalewisefemale,
    YearSalewisemale,
    YearSalewisefemale,
  	Lastfivedata,
  	TotalSale
};               



