
const ProductbillingSchema = require("../model/prodbill_schema");
const ServiceBillingSchema = require("../model/serbill_schema");
const CustomerSchema = require("../model/customer_schema");




// Report - only recent 50 by default
const Totalreport = async (req, res) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 20;
    let skip = (page - 1) * limit;
    const isExport = req.query.all === "true";
    let filters = {};
const calculateSummary = (data) => {
  let upi = 0;
  let cash = 0;
  let card = 0;
  let total = 0;

  data.forEach(item => {
    const amount = parseFloat(item.total) || 0;
    total += amount;

    const mode = (item.payment_mode || '').toLowerCase();

    if (mode === 'upi') {
      upi += amount;
    } 
    else if (mode === 'cash') {
      cash += amount;
    } 
    else if (mode === 'card') {
      card += amount;
    } 
    else if (mode === 'cash and upi') {

      const cashPart = parseFloat(item.cash_amount) || 0;
      const upiPart = parseFloat(item.UPI_amount) || 0;

      cash += cashPart;
      upi += upiPart;
    }
  });

  return {
    count: data.length,
    upi,
    cash,
    card,
    total
  };
};
    // Flag to skip pagination when filters exist

    // Text filters
    if (req.query.customer_name) {
      filters.customer_name = { $regex: req.query.customer_name, $options: "i" };
    
    }
    if (req.query.invoice_no) {
      filters.invoice_no = { 
  $regex: `^${req.query.invoice_no}$`, 
  $options: "i" 
};
    
    }
   if (req.query.payment_mode) {
  const paymode = req.query.payment_mode.toLowerCase();

  // Match exact value case-insensitive using regex ^...$ with "i" option
  filters.payment_mode = { $regex: `^${paymode}$`, $options: "i" };


}

    if (req.query.membership_no) {
      filters.membership_no = { $regex: req.query.membership_no, $options: "i" };
    
    }
       if (req.query.customer_phone) {
      filters.customer_phone = { $regex: req.query.customer_phone, $options: "i" };
    
    }
   if (req.query.gender) {
  filters.gender = { $regex: `^${req.query.gender}$`, $options: "i" };

}
if (req.query.staffname) {
  filters.$or = [
    {
      "product_details.staffname": {
        $regex: `^${req.query.staffname}`,
        $options: "i"
      }
    },
    {
      "service_details.staffname": {
        $regex: `^${req.query.staffname}`,
        $options: "i"
      }
    }
  ];
}
    // Date filters
    if (req.query.startDate && req.query.endDate) {
      filters.createdAt = {
        $gte: new Date(req.query.startDate + "T00:00:00Z"),
        $lte: new Date(req.query.endDate + "T23:59:59Z")
      };
    
    } 
    else if (req.query.date) {
      const startOfDay = new Date(req.query.date + "T00:00:00Z");
      const endOfDay = new Date(req.query.date + "T23:59:59Z");
      filters.createdAt = { $gte: startOfDay, $lte: endOfDay };
    
    }
const invoiceType = req.query.invoiceType ? req.query.invoiceType.toLowerCase() : null;

    if (invoiceType === "service") {
      const services = await ServiceBillingSchema.find(filters).sort({ createdAt: -1 });
      const totalCount = services.length;
      const summary = calculateSummary(services);
    //  const resultsToSend = services.slice(skip, skip + limit);
    const resultsToSend = isExport
  ? services
  : services.slice(skip, skip + limit);

      return res.json({
        data: resultsToSend,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
currentPage: page,
summary
      });
    } else if (invoiceType === "product") {
      const products = await ProductbillingSchema.find(filters).sort({ createdAt: -1 });
      const totalCount = products.length;
      const summary = calculateSummary(products);
    //  const resultsToSend = products.slice(skip, skip + limit);
    const resultsToSend = isExport
  ? products
  : products.slice(skip, skip + limit);

      return res.json({
        data: resultsToSend,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
currentPage: page,
summary
      });
    } else {
    // Fetch all matching data
    const [services, products] = await Promise.all([
      ServiceBillingSchema.find(filters).sort({ createdAt: -1 }),
      ProductbillingSchema.find(filters).sort({ createdAt: -1 })
    ]);

    // Merge & sort
    const allResults = [...services, ...products]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const totalCount = allResults.length;
const summary = calculateSummary(allResults);
    // Apply pagination only if no filters
 ;
    //  let resultsToSend = allResults.slice(skip, skip + limit);
    let resultsToSend = isExport ? allResults : allResults.slice(skip, skip + limit);

    res.json({
      data: resultsToSend,
      totalCount,
       totalPages: isExport ? 1 : Math.ceil(totalCount / limit),
  currentPage: isExport ? 1 : page,
//       totalPages: Math.ceil(totalCount / limit),
// currentPage: page,
summary
    });
  }
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
};







// Daywise report
const DaywiseReport = async (req, res) => {
  try {
    // Extract year and month from query parameters
    const { year, month } = req.query;

    if (!year || !month) {
      return res.status(400).json({ error: "Year and month are required." });
    }

    // Convert month name to numeric value (e.g., January -> 01)
    const selectedMonth = new Date(`${month} 1, ${year}`).getMonth() + 1;
    const monthRegex = `-${selectedMonth.toString().padStart(2, '0')}-`;

    // Fetch records for the specified year and month
    const TotalServices = await ServiceBillingSchema.find({
      date: {
        $regex: `^${year}${monthRegex}`, // Match year and month
      },
    }).sort({ createdAt: -1 });

    const TotalProducts = await ProductbillingSchema.find({
      date: {
        $regex: `^${year}${monthRegex}`, // Match year and month
      },
    }).sort({ createdAt: -1 });

    // Combine and process data
    const final = [...TotalServices, ...TotalProducts];
    const sortedArray = final.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Calculate total cost
    let Total_cost = 0;
    sortedArray.forEach((item) => {
      Total_cost += parseFloat(item.total || 0);
    });

    // Respond with data
    res.status(200).json({
      Total_cost,
      sortedArray,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// Monthwise report
const Monthwisereport = async (req, res) => {
  const year = req.query.year;
  console.log('Received year:', year);

try {
  // Validate the year format (four digits)
  const isValidYear = /^\d{4}$/.test(year);

  if (!isValidYear) {
    throw new Error('Invalid year format. Please provide a valid four-digit year.');
  }

  // Parse the year as an integer
  const parsedYear = parseInt(year, 10);

  // Check if the parsed year is a valid number
  if (isNaN(parsedYear)) {
    throw new Error('Invalid year. Please provide a valid numeric value.');
  }

  // Calculate the start and end dates for the entire year
  const startDate = new Date(`${parsedYear}-01-01T00:00:00.000Z`);
  const endDate = new Date(`${parsedYear + 1}-01-01T00:00:00.000Z`);
  
        
        // Construct the start and end date of the year
       // const startDate = new Date(year, 0, 1); // January 1st
       // const endDate = new Date(year, 11, 31, 23, 59, 59);

  // Fetch records in ServiceBillingSchema within the specified date range
  const TotalServices = await ServiceBillingSchema.find({
    date: {
        $regex: `^${year}-`, // Using regex to match the year at the beginning of the string
      }

  }).sort({ createdAt: -1 });

  // Fetch records in ProductbillingSchema within the specified date range
  const TotalProducts = await ProductbillingSchema.find({
    date: {
        $regex: `^${year}-`, // Using regex to match the year at the beginning of the string
      }

  }).sort({ createdAt: -1 });

  // Combine and sort the results from both schemas
  const final = [...TotalServices, ...TotalProducts];

  const sortedArray = final.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.status(200).json(sortedArray);
} catch (error) {
  res.status(400).json({ error: error.message });
}




}


module.exports = {
  Totalreport,
  DaywiseReport,
  Monthwisereport
};



