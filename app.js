const exp=require("express")();
const body=require("body-parser");
const cors=require("cors")
const cookieParser = require("cookie-parser");


exp.use(body.json({extended:true}))
exp.use(body.urlencoded({extended:true}))


exp.use(cors({credentials: true,}));
exp.use(function(req,res,next){
    res.header("Access-Control-Allow-Origin","*");
    res.header("Access-Control-Allow-Methods",'GET,POST,OPTIONS,PUT,PATCH,DELETE');
    res.header("Access-Control-Allow-Headers","Origin,X-Requested-with,Content-Type,Accept,authentication-token,app");
    next();
})

require("./route")(exp)
require("./config/mongoose")

// auth route

const authController = require("./controller/authController");
const requireAuth = require("./middleware/auth");
exp.use(cookieParser());
exp.post('/login',authController.Login);
exp.get('/logout',requireAuth,authController.Logout);


// service route
const serviceController = require("./controller/serviceController");
const express = require("express");
exp.use(express.json());
exp.get('/service-list',serviceController.listService);
exp.post('/service-store',serviceController.storeService);
exp.get('/find-service/:id',serviceController.findUser);
exp.put('/update-service/:id',serviceController.updateService);
exp.delete('/delete-service/:id',serviceController.deleteservice);
exp.get('/getserviceID',serviceController.serviceid);
exp.get('/categorySearch/:id',serviceController.categorySearch);
//exp.get('/service-search/:id',serviceController.Searchsearch);

// product route
const productController = require("./controller/productController");

exp.get('/product-list',productController.listProduct);
exp.post('/product-store',productController.storeProduct);
exp.get('/find-product/:id',productController.findProduct);
exp.put('/update-product/:id',productController.updateProduct);
exp.delete('/delete-product/:id',productController.deleteProduct);
exp.get('/getproductID',productController.Productid);
exp.get('/categorysearch_prod/:id',productController.categorySearch);
exp.post('/add-quantity/:id',productController.addQuantity);
exp.post('/editQuantity/:id',productController.editQuantity);
exp.post('/salon-expense/:id',productController.Salonexpense);
exp.get('/productIDsearch/:id',productController.ProductIDsearch);

// inventory
exp.get('/total-salonproduct',productController.TotalsalonProduct);
exp.get('/total-retailproduct',productController.TotalretailProduct);
exp.get('/stockin_retail',productController.RetailStockin);
exp.get('/stockin_salon',productController.SalonStockin);
exp.get('/least_retail',productController.LeastStockretail);
exp.get('/least_salon',productController.LeastStocksalon);
exp.get('/stockout-retail',productController.RetailStockout);
exp.get('/stockout-salon',productController.SalonStockout);

// customer route
const customerController = require("./controller/customerController");

exp.get('/customer-list',customerController.listCustomer);
exp.post('/customer-store',customerController.storeCustomer);
exp.get('/find-customer/:id',customerController.findCustomer);
exp.put('/update-customer/:id',customerController.updateCustomer);
exp.delete('/delete-customer/:id',customerController.deleteCustomer);
exp.get('/getcustomerID',customerController.Customerid);
exp.get('/getdetails/:id',customerController.customerDetail);
exp.put('/update-customerPhone/:id',customerController.updateCustomerPhone);

// admin route
const adminController = require("./controller/adminController");

exp.get('/admin-list',adminController.listAdmin);
exp.post('/admin-store',adminController.storeAdmin);
exp.get('/find-admin/:id',adminController.findAdmin);
exp.put('/update-admin/:id',adminController.updateAdmin);
exp.delete('/delete-admin/:id',adminController.deleteAdmin);

// staff route
const staffController = require("./controller/staffController");
const fileupload = require("./middleware/fileupload");

exp.get("/staff-list",staffController.getStaff);
exp.post("/staff-store",fileupload.single('image'),staffController.storeStaff);
exp.get("/find-staff/:id",staffController.editstaff);
exp.put("/update-staff/:id",fileupload.single('image'),staffController.updatestaff);
exp.delete("/delete-staff/:id",staffController.deletestaff);
exp.get('/getstaffID',staffController.Staffid);
exp.get('/Malestaff',staffController.Malestaff);
exp.get('/femalestaff',staffController.Femalestaff);


// service billing route
const servbillController = require("./controller/servbillController");

exp.get('/servbill-list',servbillController.listSerbill);
exp.post('/servbill-store',servbillController.storeSerbill);
exp.get('/find-servbill/:id',servbillController.findSerbill);
exp.put('/update-servbill/:id',servbillController.updateSerbill);
exp.delete('/delete-servbill/:id',servbillController.deleteSerbill);
exp.get('/getservbillID',servbillController.Servbillinv);
exp.get('/serv-search',servbillController.Servsearch);
exp.get('/servpdf',servbillController.Pdfgenerate);
//exp.get('/serviceIDsearch/:id',servbillController.serviceIDsearch);

// Product billing route
const prodbillController = require("./controller/prodbillController");

exp.get('/prodbill-list',prodbillController.listProdbill);
exp.post('/prodbill-store',prodbillController.storeProdbill);
exp.get('/find-prodbill/:id',prodbillController.findProdbill);
exp.put('/update-prodbill/:id',prodbillController.updateProdbill);
exp.delete('/delete-prodbill/:id',prodbillController.deleteProdbill);
exp.get('/getprodbillID',prodbillController.Prodbillinv);
exp.get('/prod-search',prodbillController.Prodsearch);
exp.get('/productpdf',prodbillController.Pdfgenerate);

// expense
const expenseController = require('./controller/expenseController');

exp.get('/expense-list',expenseController.listExpense);
exp.post('/expense-store',expenseController.storeExpense);
exp.get('/find-expense/:id',expenseController.findExpense);
exp.put('/update-expense/:id',expenseController.updateExpense);
exp.delete('/delete-expense/:id',expenseController.deleteExpense);

// dashboard routes

const dashboardController = require("./controller/dashboardController");

exp.get("/total-no-bill",dashboardController.Totalnoofbills);
exp.get("/total-no-customer",dashboardController.Totalnoofcustomer);
exp.get("/totalDay-no-sale",dashboardController.TotalDaynoofsales);
exp.get("/total-no-service",dashboardController.Totalnoofservice);
exp.get("/month-no-sale",dashboardController.MonthSale);
exp.get("/year-no-sale",dashboardController.YearSale);
exp.get("/Day-no-male",dashboardController.Daywisemale);
exp.get("/Day-no-female",dashboardController.Daywisefemale);
exp.get("/Month-no-male",dashboardController.MonthSalewisemale);
exp.get("/Month-no-female",dashboardController.MonthSalewisefemale);
exp.get("/Year-no-male",dashboardController.YearSalewisemale);
exp.get("/Year-no-female",dashboardController.YearSalewisefemale);
exp.get("/Lastfivedata",dashboardController.Lastfivedata);
exp.get("/total-no-sale",dashboardController.TotalSale);




// report

const ReportController = require("./controller/reportController");

exp.get("/total-report",ReportController.Totalreport);
exp.get("/total-reports",ReportController.Totalreport);

exp.get("/daywise-report",ReportController.DaywiseReport);

exp.get("/monthwise-report",ReportController.Monthwisereport);
exp.get("/years", ReportController.GetAvailableYears);
exp.get("/top-services",ReportController.TopServices);
exp.get("/top-products",ReportController.TopProducts);
exp.get("/gender-sale",ReportController.ServiceGenderSales);




//file preview api
exp.use('/static', express.static('uploads')) 

const csv = require("csvtojson");

// customer schema
const Customer = require("./model/customer_schema");

// testing API
exp.post('/csvupload',fileupload.single('image'), async (req, res)=>{
    const filepath = await csv().fromFile(req.file.path);
    try {
        const docs = await Customer.insertMany(filepath);
        res.json({docs});
    } catch (err) {
        console.error(err);
    }
});

var html_to_pdf = require('html-pdf-node');

exp.get('/pdf-test',async (req,res)=>{
    let options = { format: 'A4' };
// Example of options with args //
// let options = { format: 'A4', args: ['--no-sandbox', '--disable-setuid-sandbox'] };

    let file = { content: "<h1>Welcome to html-pdf-node</h1>" };
    
    html_to_pdf.generatePdf(file, options).then(pdfBuffer => {
    res.send(pdfBuffer)
    }); 
    
});

const csvs = require('csv-parser'); 
const fs = require('fs'); 

const Servicebill = require("./model/serbill_schema");


exp.post('/servicebilldatas',fileupload.single('image'), async (req, res) => {
    // Read CSV file and parse its contents
    const results = [];
    fs.createReadStream(req.file.path)
        .pipe(csvs())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            // Process each row of the CSV file
            try {
                // Map CSV data to match the Mongoose model schema
                const mappedData = results.map(row => ({
                    invoice_no: row['Invoice No'],
                    customer_name: row['Customer Name'],
                    customer_phone: row['Customer Phone'],
                    service_details: [{
                        service_name: row['Service Name'],
                        service_gender: row['Service Gender'],
                        staffname: row['Staff Name'],
                        quantity: parseInt(row['Quantity']),
                        service_price: parseFloat(row['Service Price']),
                        discount: row['Discount'],
                        amount: parseFloat(row['Amount'])
                    }],
                    payment_mode: row['Payment Mode'],
                    sub_total: row['Sub Total'],
                    gst: row['GST'],
                    total: row['Total'],
                    date: row['Date'],
                    cash_amount: row['Cash Amount'],
                    UPI_amount: row['UPI Amount'],
                    membership_no: row['Membership No']
                }));

                // Insert the mapped data into the database
                const insertedData = await Servicebill.insertMany(mappedData);

                // Send response with inserted documents
                res.json({ insertedData });
            } catch (error) {
                console.error(error);
                res.status(500).json({ error: error });
            }
        });
});


const port=3011;

exp.listen(port,()=>{
    console.log(`${port} is on the way`); 
})






