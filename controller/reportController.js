
const ProductbillingSchema = require("../model/prodbill_schema");
const ServiceBillingSchema = require("../model/serbill_schema");
const CustomerSchema = require("../model/customer_schema");



// report 

// const Totalreport = async (req, res) => {
//   try {
//     // Fetch last 3 records in ServiceBillingSchema
//     const TotalServices = await ServiceBillingSchema.find()
//       .sort({ createdAt: -1 }) // Assuming there's a 'createdAt' field


//     // Fetch last 2 records in ProductbillingSchema
//     const TotalProducts = await ProductbillingSchema.find()
//       .sort({ createdAt: -1 }) // Assuming there's a 'createdAt' field

//     // Sending both responses in a single variable
//     const final = [...TotalServices, ...TotalProducts];

//     const sortedArray = final.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
//     sortedArray.forEach(item => {
//   item.total = parseFloat(item.total); // Convert total to a number if it's a string
// });

// // Calculate the overall total
// const overallTotal = sortedArray.reduce((acc, item) => acc + item.total, 0);


//     res.status(200).json({
//       sortedArray:sortedArray,
//                          });
//   } catch (error) {
//     res.status(500).json({ error: error.message });

//   }

// }
// Report - only recent 50 by default
const Totalreport = async (req, res) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 50;
    let skip = (page - 1) * limit;
    let filters = {};

    let ignorePagination = false; // Flag to skip pagination when filters exist

    // Text filters
    if (req.query.customer_name) {
      filters.customer_name = { $regex: req.query.customer_name, $options: "i" };
      ignorePagination = true;
    }
    if (req.query.invoice_no) {
      filters.invoice_no = { $regex: req.query.invoice_no, $options: "i" };
      ignorePagination = true;
    }
   if (req.query.payment_mode) {
  const paymode = req.query.payment_mode.toLowerCase();

  // Match exact value case-insensitive using regex ^...$ with "i" option
  filters.payment_mode = { $regex: `^${paymode}$`, $options: "i" };

  ignorePagination = true;
}

    if (req.query.membership_no) {
      filters.membership_no = { $regex: req.query.membership_no, $options: "i" };
      ignorePagination = true;
    }
       if (req.query.customer_phone) {
      filters.customer_phone = { $regex: req.query.customer_phone, $options: "i" };
      ignorePagination = true;
    }
    if (req.query.gender) {
      filters.gender = { $regex: req.query.gender, $options: "i" };
      ignorePagination = true;
    }

    // Date filters
    if (req.query.startDate && req.query.endDate) {
      filters.createdAt = {
        $gte: new Date(req.query.startDate + "T00:00:00Z"),
        $lte: new Date(req.query.endDate + "T23:59:59Z")
      };
      ignorePagination = true;
    } 
    else if (req.query.date) {
      const startOfDay = new Date(req.query.date + "T00:00:00Z");
      const endOfDay = new Date(req.query.date + "T23:59:59Z");
      filters.createdAt = { $gte: startOfDay, $lte: endOfDay };
      ignorePagination = true;
    }
const invoiceType = req.query.invoiceType ? req.query.invoiceType.toLowerCase() : null;

    if (invoiceType === "service") {
      const services = await ServiceBillingSchema.find(filters).sort({ createdAt: -1 });
      const totalCount = services.length;
      const resultsToSend = ignorePagination ? services : services.slice(skip, skip + limit);

      return res.json({
        data: resultsToSend,
        totalCount,
        totalPages: ignorePagination ? 1 : Math.ceil(totalCount / limit),
        currentPage: ignorePagination ? 1 : page,
      });
    } else if (invoiceType === "product") {
      const products = await ProductbillingSchema.find(filters).sort({ createdAt: -1 });
      const totalCount = products.length;
      const resultsToSend = ignorePagination ? products : products.slice(skip, skip + limit);

      return res.json({
        data: resultsToSend,
        totalCount,
        totalPages: ignorePagination ? 1 : Math.ceil(totalCount / limit),
        currentPage: ignorePagination ? 1 : page,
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

    // Apply pagination only if no filters
 ;
      let resultsToSend = allResults;
    if (!ignorePagination) {
      resultsToSend = allResults.slice(skip, skip + limit);
    }

    res.json({
      data: resultsToSend,
      totalCount,
      totalPages: ignorePagination ? 1 : Math.ceil(totalCount / limit),
      currentPage: ignorePagination ? 1 : page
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



