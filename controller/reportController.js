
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
    const { year, month } = req.query;

    if (!year || !month) {
      return res.status(400).json({ error: "Year and month are required." });
    }

    const monthIndex = new Date(`${month} 1, ${year}`).getMonth();

    if (isNaN(monthIndex)) {
      return res.status(400).json({ error: "Invalid month name" });
    }

    const startDate = new Date(year, monthIndex, 1);
    const endDate = new Date(year, monthIndex + 1, 1);

    // 🔹 SERVICE DATA
    const services = await ServiceBillingSchema.find({
      createdAt: { $gte: startDate, $lt: endDate }
    }).sort({ createdAt: -1 });

    // 🔹 PRODUCT DATA
    const products = await ProductbillingSchema.find({
      createdAt: { $gte: startDate, $lt: endDate }
    }).sort({ createdAt: -1 });

    // 🔥 MERGE DATA
    const final = [...services, ...products]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // 🔥 CALCULATE TOTALS
    let serviceTotal = 0;
    let productTotal = 0;

    services.forEach(item => {
      
      serviceTotal += parseFloat(item.total || 0);
    });

    products.forEach(item => {
      productTotal += parseFloat(item.total || 0);
    });

    const total = serviceTotal + productTotal;
    const count = final.length;

    res.status(200).json({
      month,
      year,
      serviceTotal,
      productTotal,
      total,
      count,
      data: final   // 👈 full records like before
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Monthwise report
const Monthwisereport = async (req, res) => {
  const year = req.query.year;

  try {
    if (!/^\d{4}$/.test(year)) {
      return res.status(400).json({ error: "Invalid year format" });
    }

    const parsedYear = parseInt(year);

    const startDate = new Date(`${parsedYear}-01-01T00:00:00.000Z`);
    const endDate = new Date(`${parsedYear + 1}-01-01T00:00:00.000Z`);

    // 🔹 SERVICE DATA
    const serviceData = await ServiceBillingSchema.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lt: endDate }
        }
      },
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          total: {
  $sum: {
    $toDouble: { $ifNull: ["$total", 0] }
  }
},
          count: { $sum: 1 }
        }
      }
    ]);

    // 🔹 PRODUCT DATA
    const productData = await ProductbillingSchema.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lt: endDate }
        }
      },
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          total: {
  $sum: {
    $toDouble: { $ifNull: ["$total", 0] }
  }
},
          count: { $sum: 1 }
        }
      }
    ]);

    // 🔥 MERGE BOTH
    const monthMap = {};

    const merge = (data) => {
      data.forEach(item => {
        const month = item._id.month;

        if (!monthMap[month]) {
          monthMap[month] = { total: 0, count: 0 };
        }

        monthMap[month].total += item.total;
        monthMap[month].count += item.count;
      });
    };

    merge(serviceData);
    merge(productData);


    const result = Object.keys(monthMap)
      .map(m => ({
        month: Number(m),     // 1–12
        total: monthMap[m].total,
        count: monthMap[m].count
      }))
      .sort((a, b) => a.month - b.month);
const grandTotal = result.reduce((sum, item) => sum + item.total, 0);
const totalCount = result.reduce((sum, item) => sum + item.count, 0);
    res.status(200).json({
  monthly: result,
  grandTotal,
  totalCount
});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const GetAvailableYears = async (req, res) => {
  try {
    const serviceYears = await ServiceBillingSchema.aggregate([
      {
        $group: {
          _id: { $year: "$createdAt" }
        }
      }
    ]);

    const productYears = await ProductbillingSchema.aggregate([
      {
        $group: {
          _id: { $year: "$createdAt" }
        }
      }
    ]);

   
    const yearSet = new Set();

    serviceYears.forEach(y => yearSet.add(y._id));
    productYears.forEach(y => yearSet.add(y._id));

    const years = Array.from(yearSet).sort((a, b) => b - a);

    res.status(200).json(years);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const TopServices = async (req, res) => {
  try {
    const data = await ServiceBillingSchema.aggregate([
      { $unwind: "$service_details" },
      {
        $group: {
          _id: "$service_details.service_name",
          totalAmount: {
            $sum: { $toDouble: "$service_details.amount" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 10 }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });



  }
};
const TopProducts = async (req, res) => {
  try {
    const data = await ProductbillingSchema.aggregate([
      { $unwind: "$product_details" },
      {
        $group: {
          _id: "$product_details.Product_name",
          totalAmount: {
            $sum: { $toDouble: "$product_details.amount" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalAmount: -1 } },
      { $limit: 10 }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const ServiceGenderSales = async (req, res) => {
  try {

    const data = await ServiceBillingSchema.aggregate([
      {
        $unwind: "$service_details"
      },
      {
        $group: {
          _id: {
            $toLower: {
              $ifNull: ["$service_details.service_gender", "unknown"]
            }
          },
          totalAmount: {
            $sum: {
              $toDouble: {
                $ifNull: ["$service_details.amount", 0]
              }
            }
          },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          gender: "$_id",
          totalAmount: 1,
          count: 1,
          _id: 0
        }
      }
    ]);

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  Totalreport,
  DaywiseReport,
  Monthwisereport,
  GetAvailableYears,
 TopServices,
 TopProducts,
 ServiceGenderSales
};



