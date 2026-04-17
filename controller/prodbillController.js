
// Product schema
const Productbill = require('../model/prodbill_schema');
const Stockoutschema = require("../model/sockout_schema");
const ProductSchema = require("../model/product_schema");
const puppeteer = require('puppeteer');

// fetch the data from database
const listProdbill = async (req,res)=>{

    try{
        const listprodbill = await Productbill.find().sort({ createdAt: -1 });

        res.json({
            listprodbill,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeProdbill = async (req,res) => {
    
    const invoice_no = req.body.invoice_no;
    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const  gender=req.body.gender;
    const product_details = req.body.product_details;
    const payment_mode = req.body.payment_mode;
    const sub_total = req.body.sub_total;
    const gst = req.body.gst;
    const total = req.body.total;
    const date = req.body.date;
  	const cash_amount = req.body.cash;
  	const UPI_amount = req.body.upi;
    const membership_no = req.body.membership_no;

    //return res.json({product_details[i].quantity})

    try {

        for(i=0;i<product_details.length;i++){
        
            var Product_id = product_details[i].Product_id;
    
            const findproduct = await ProductSchema.find({ Product_id });
            // console.log(findproduct)
    
            var quantity = parseInt(findproduct[0].Product_quantity) - parseInt(product_details[i].quantity);
            var stockout = parseInt(findproduct[0].stockout) + parseInt(product_details[i].quantity);
            var Product_type = findproduct[0].Product_type;

            // console.log(quantity,stockout)

            const products = await ProductSchema.findOneAndUpdate({ Product_id},{
                 Product_quantity:quantity,
                 stockout,
               
             })
    

              
            const Stockoutdetails = await Stockoutschema.create({
                Product_id,
                Product_quantity:parseInt(product_details[i].Product_quantity),
                Product_type,    
            })
    
        }

        const prodbill = await Productbill.create({
            invoice_no,
            customer_name,
            customer_phone,
            product_details,
            payment_mode,
            sub_total,
            gst,
             gender,
            total,
            date,
          	cash_amount,
            UPI_amount,
          	membership_no,
        })

        
    
        res.json({
            prodbill,

        });


        
    } catch (error) {
        console.error(error); 
        res
            .status(500)
            .json({ message: error })
    }
}

// fetch the unique member using ID
const findProdbill = async (req,res)=>{
    
    try {
        const prodbillID = req.params.id;

        const findprodbill = await Productbill.findById(prodbillID);

        res.json({
            findprodbill
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the Product
const updateProdbill = async (req,res) => {
    const prodbillID = req.params.id;

    const invoice_no = req.body.invoice_no;
    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const  gender=req.body.gender;
    const product_details = req.body.product_details;
    const payment_mode = req.body.payment_mode;
    const sub_total = req.body.sub_total;
    const gst = req.body.gst;
    const total = req.body.total;
    const date = req.body.date;
  	const cash_amount = req.body.cash;
  	const UPI_amount = req.body.upi;
    const membership_no = req.body.membership_no;

    
    try {

        await Productbill.findByIdAndUpdate(prodbillID, {
            invoice_no,
            customer_name,
            customer_phone,
            product_details,
            payment_mode,
            sub_total,
            gst,
            gender,
            total,
            date,
            cash_amount,
            UPI_amount,
            membership_no
        })
    
        const updateprodbill = await Productbill.findById(prodbillID);
    
        res.json({
            updateprodbill
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// delete Product
const deleteProdbill = async (req,res)=>{

    const prodbillID = req.params.id;

    try {
        const deleteprodbill = await Productbill.findByIdAndDelete(prodbillID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// get Product ID
const Prodbillinv = async (req,res)=>{
    const count = await Productbill.countDocuments({});
    const prodbill_string = "PINV00";

    try {
        if(count == 0){
            res.json({
                productinvoice_no:prodbill_string+"1",
            })
        }
        else{
            const lastDocument = await Productbill.findOne({}).sort({ createdAt: -1 });
            const productinvoice_lastone = lastDocument.invoice_no
            const match = productinvoice_lastone.match(/\d+$/);
            const result = match ? match[0] : '';
            const Productinvoice = parseInt(result)+1;
            res.json({
                productinvoice_no: prodbill_string+Productinvoice
            });
        }
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// Prodsearch
const Prodsearch = async (req,res)=>{
    const query = buildQuery(req.query);
  
    function buildQuery(queryParams) {
      const query = {};
  
      if (queryParams.startDate && queryParams.endDate) {
        query.createdAt = {
          $gte: new Date(queryParams.startDate),
          $lte: new Date(queryParams.endDate),
        };
        
      }
  
      if (queryParams.invoice_no) {
        query.invoice_no = queryParams.invoice_no;
      }
  
      // Use dot notation to query nested field
      if (queryParams.staffname) {
        query['product_details.staffname'] = queryParams.staffname;
      }
  
      if (queryParams.customer_name) {
        query.customer_name = queryParams.customer_name;
      }
  
      if (queryParams.customer_phone) {
        query.customer_phone = queryParams.customer_phone;
      }
  
      if (queryParams.payment_mode) {
        query.payment_mode = queryParams.payment_mode;
      }
    if (queryParams.gender) {
        query.gender = queryParams.gender;
      }
      return query;
    }
  
    try {
      const results = await Productbill.find(query);

      res.json({
        results
      });
      
    } catch (error) {
      console.error(error);
      res.status(500).send('Internal Server Error');
    }
}


// PDF generate API

const Pdfgenerate = async (req, res) => {
    
    const invoice_no = req.query.invoice_no;
    const customer_name = req.query.customer_name;
    const customer_phone = req.query.customer_phone;
     const gender = req.query.gender;
    const product_details = req.query.product_details; // Assuming this is an array of product details
    let payment_mode = req.query.payment_mode;
    const sub_total = req.query.sub_total;
    const gst = req.query.gst;
    const total = req.query.total;
    const date = req.query.date;
    var cash_amount = 0;
    var UPI_amount = 0;
     
    let gst_percentage = req.query.gst_percent;
    const membership_no = req.query.membership_no;
  	UPI_amount = req.query.upi;
    cash_amount = req.query.cash;



    function generateTableRows(products) {
        try {
            // Parse the JSON string into a JavaScript array
            const productArray = JSON.parse(products);
    
            // Check if the parsed result is an array
            if (Array.isArray(productArray)) {
                // Use the map function on the array
                return productArray.map(product => `
                    <tr>
                        <td>${product.Product_name}</td>
                        <td>${product.Product_category}</td>
                        <td>${product.quantity}</td>
                        <td>${product.Product_price}</td>
                        <td>${product.amount}</td>
                    </tr>
                `).join('');
            } else {
                console.error('Parsed product_details is not an array:', productArray);
                return ''; // or handle it as appropriate
            }
        } catch (error) {
            console.error('Error parsing product_details:', error);
            return ''; // or handle it as appropriate
        }
    }
    // Generate HTML content dynamically including the product details
   let paymentDetailsHTML = ""; // Initialize an empty string to hold payment details HTML

if (payment_mode === "cash and upi") {
    payment_mode = "Cash & UPI"
    paymentDetailsHTML = `
        <div class="col-md-6">
            cash  
        </div>
        <div class="col-md-6">
            : ${cash_amount}.00
        </div>
		<div class="col-md-6">
            UPI  
        </div>
        <div class="col-md-6">
            : ${UPI_amount}.00
        </div>`;
}
  let MemberHTML="";
if(membership_no != null){
	MemberHTML = `<b>Membership No</b> : ${membership_no}<br>`;
}  

const htmlContent = `<!DOCTYPE html>
    <html lang="en">
    
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>invoice</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
        <script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.slim.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
        <style>
            * {
                font-family: "Lato";
                word-spacing: 2px;
                letter-spacing: 0px;
            }
        </style>
    </head>
    
    <body>
        <div class="container">
    
            <div class="row">
                <div class="col-md-12 my-5">
                    <h1 class="text-center">
                        MARVEL SALON
                    </h1>
                    </h1>
                </div>
                <div class="col-md-6 ">
                    <p>
                        3/429,First Floor,  <br>
                        Mettukuppam Bus Stop Thoraipakkam, <br>
                        OMR Food Street, Near by NJK Avenue Old Mahaballipuram Road, SH 49A,<br>
                        Chennai-600097 <br>
                        Phone Number :  73056 31333
                    </p>
                </div>
    
                <div class="col-md-6  right-top d-flex" style="justify-content: end;">
                    <p>
                        <b>Bill No</b> : ${invoice_no}<br>
						${MemberHTML}
                        <b>Date</b> : ${date}<br>
                        <b>Customer</b> : ${customer_name}<br>
                        <b>Mobile No</b> : ${customer_phone}<br>
                    </p>
                </div>
            </div>
    
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th scope="col">Product Name</th>
                        <th scope="col">Category</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Cost</th>
                        <th scope="col">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${generateTableRows(product_details)}
                </tbody>
            </table>
    
            <div class="row">
                <div class="col-md-6 ">
                    <div class="row">
                        <div class="col-md-6">
                            Payment mode
                        </div>
                        <div class="col-md-6">
                            : ${payment_mode}
                        </div>
                        ${paymentDetailsHTML} <!-- Include payment details HTML here -->
                        <div class="col-md-6">
                            Total Gross Amount  
                        </div>
                        <div class="col-md-6">
                           : ${sub_total}
                        </div>
                        <div class="col-md-6">
                            GST(${gst_percentage}%) 
                        </div>
                        <div class="col-md-6">
                           : ${gst}
                        </div>
                        <div class="col-md-6">
                            <b>Net Amount</b>
                        </div>
                        <div class="col-md-6">
                           : ${total}
                        </div>
                    </div>
                </div>
            </div>
    
        </div>
    </body>
    
    </html>`;


    // Generate PDF using puppeteer
    //const browser = await puppeteer.launch();
let browser = await puppeteer.launch({ executablePath: '/usr/bin/chromium-browser', args: [ '--disable-gpu', '--disable-setuid-sandbox', '--no-sandbox', '--no-zygote' ] })
    const page = await browser.newPage();
    await page.setContent(htmlContent);
    const pdfBuffer = await page.pdf();
    await browser.close();

    // Send the PDF as a response
    res.contentType('application/pdf');
    res.send(pdfBuffer);

};





module.exports = {
    listProdbill,
    storeProdbill,
    findProdbill,
    updateProdbill,
    deleteProdbill,
    Prodbillinv,
    Prodsearch,
    Pdfgenerate
};               



