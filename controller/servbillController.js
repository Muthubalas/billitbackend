
// service schema
const Servicebill = require('../model/serbill_schema');
const puppeteer = require('puppeteer');
var html_to_pdf = require('html-pdf-node');

// fetch the data from database
const listSerbill = async (req,res)=>{

    try{
        const listservbill = await Servicebill.find().sort({ createdAt: -1 });

        res.json({
            listservbill,
        })
      } catch(error) { 
        res
            .status(500)
            .json({ message: "Service ERROR" })
      }
};

// store the data to database
const storeSerbill = async (req,res) => {
    //var date=new Date()
    const invoice_no = req.body.invoice_no;
    const customer_name = req.body.customer_name;
    const  gender=req.body.gender;
    const customer_phone = req.body.customer_phone;
    const service_details = req.body.service_details;
    const payment_mode = req.body.payment_mode;
    const sub_total = req.body.sub_total;
    const gst = req.body.gst;
    const total = req.body.total;
    const date = req.body.date;
  	const cash_amount = req.body.cash;
  	const UPI_amount = req.body.upi;
    const membership_no = req.body.membership_no;

    try {
        const servbill = await Servicebill.create({
            invoice_no,
            customer_name,
            customer_phone,
            service_details,
            payment_mode,
            sub_total,
            gender,
            gst,
            total,
            date,
          	cash_amount,
          	UPI_amount,
          	membership_no
            
        })
    
        res.json({
            servbill
        });
        
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// fetch the unique member using ID
const findSerbill = async (req,res)=>{
    
    try {
        const servbillID = req.params.id;

        const findservbill = await Servicebill.findById(servbillID);

        res.json({
            findservbill
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// updating the service
const updateSerbill = async (req,res) => {
    const SerbillID = req.params.id;

    const invoice_no = req.body.invoice_no;
    const customer_name = req.body.customer_name;
    const customer_phone = req.body.customer_phone;
    const  gender=req.body.gender;
    const service_details = req.body.service_details;
    const payment_mode = req.body.payment_mode;
    const sub_total = req.body.sub_total;
    const gst = req.body.gst;
    const total = req.body.total;
    const date = req.body.date;
    const cash_amount = req.body.cash;
  	const UPI_amount = req.body.upi;
    const membership_no = req.body.membership_no;

    
    try {

        await Servicebill.findByIdAndUpdate(SerbillID, {
            invoice_no,
            customer_name,
            customer_phone,
            service_details,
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
    
        const updateservbill = await Servicebill.findById(SerbillID);
    
        res.json({
            updateservbill
        })

    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
}

// delete service
const deleteSerbill = async (req,res)=>{

    const SerbillID = req.params.id;

    try {
        const deleteservbill = await Servicebill.findByIdAndDelete(SerbillID);

        res.json({
            success:"deleted successfully"
        })
    } catch (error) {
        res
            .status(500)
            .json({ message: "Service ERROR" })
    }
};

// get service ID
const Servbillinv = async (req, res) => {
  const count = await Servicebill.countDocuments({});
  const servbill_string = "SINV00";

  try {
    if (count === 0) {
      return res.json({
        serviceinvoice_no: servbill_string + "1",
      });
    } else {
      const lastDocument = await Servicebill.findOne({}).sort({ createdAt: -1 });

      // Check if lastDocument exists and has an invoice_no
      if (!lastDocument || !lastDocument.invoice_no) {
        // If no invoice_no in lastDocument, find any document with a valid invoice_no
        const validDocument = await Servicebill.findOne({ invoice_no: { $exists: true, $ne: null } }).sort({ createdAt: -1 });

        if (!validDocument || !validDocument.invoice_no) {
          // If no valid document is found
          return res.json({
            message: 'No valid documents found in the Servicebill collection.',
            serviceinvoice_no: '1' // Assuming this is the first invoice number
          });
        } else {
          // If a valid document is found, extract its invoice_no
          const serviceinvoice_lastone = validDocument.invoice_no;

          // Extract the number part from the invoice_no
          const match = serviceinvoice_lastone.match(/\d+$/);
          const result = match ? match[0] : '';

          // Increment the invoice number
          const Serviceinvoice = result ? parseInt(result) + 1 : 1;

          // Return the next service invoice number
          return res.json({
            serviceinvoice_no: servbill_string + Serviceinvoice
          });
        }
      } else {
        // If lastDocument exists and has a valid invoice_no
        const serviceinvoice_lastone = lastDocument.invoice_no;

        // Extract the number part from the invoice_no
        const match = serviceinvoice_lastone.match(/\d+$/);
        const result = match ? match[0] : '';

        // Increment the invoice number
        const Serviceinvoice = result ? parseInt(result) + 1 : 1;

        // Return the next service invoice number
        return res.json({
          serviceinvoice_no: servbill_string + Serviceinvoice
        });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// service search
const Servsearch = async (req, res) => {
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
        query['service_details.staffname'] = queryParams.staffname;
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
      const results = await Servicebill.find(query);

      res.json(results);
    } catch (error) {
      console.error(error);
      res.status(500).send('Internal Server Error');
    }
  };
  
  
// PDF generate API

const Pdfgenerate = async (req, res) => {
  

  function generateServiceTableRows(services) {
      try {
          // Check if the parameter is already an array
          if (Array.isArray(services)) {
              return services.map(service => `
                  <tr>
                      <td>${service.service_name}</td>
                      <td>${service.service_gender}</td>
                      <td>${service.staffname}</td>
                      <td>${service.quantity}</td>
                      <td>${service.service_price}</td>
                      <td>${service.amount}</td>
                  </tr>
              `).join('');
          } else {
              console.error('Parsed service_details is not an array:', services);
              return ''; // or handle it as appropriate
          }
      } catch (error) {
          console.error('Error processing service_details:', error);
          return ''; // or handle it as appropriate
      }
  }

  try {
    const invoice_no = req.query.invoice_no;
  const customer_name = req.query.customer_name;
  const customer_phone = req.query.customer_phone;
    const gender = req.query.gender;
  let service_details = req.query.service_details; // Assuming this is an array of service details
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

  // If service_details is a string, parse it into a JSON array
  if (typeof service_details === 'string') {
      try {
          service_details = JSON.parse(service_details);
      } catch (error) {
          console.error('Error parsing service_details:', error);
          service_details = []; // or handle it as appropriate
      }
  }

  // Generate HTML content dynamically including the service details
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
				*{
					font-family:"Lato";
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
                  <thead >
                      <tr >
                          <th scope="col">Service Name</th>
                          <th scope="col">Gender</th>
                          <th scope="col">Staff Name</th>
                          <th scope="col">Quantity</th>
                          <th scope="col">Cost</th>
                          <th scope="col">Amount</th>
                      </tr>
                  </thead>
                  <tbody>
                      ${generateServiceTableRows(service_details)}
                  </tbody>
              </table>
              <div class="row">
                  <div class="col-md-6">
                      <div class="row">
						  <div class="col-md-6">
                              Payment mode
                          </div>
                          <div class="col-md-6">
                              : ${payment_mode}
                          </div>
						  ${paymentDetailsHTML}
                          <div class="col-md-6">
                              Total Gross Amount  
                          </div>
                          <div class="col-md-6">
                              : ${sub_total}
                          </div>
                          <div class="col-md-6">
                              GST(${gst_percentage}) 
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


      let browser = await puppeteer.launch({ executablePath: '/usr/bin/chromium-browser', args: [ '--disable-gpu', '--disable-setuid-sandbox', '--no-sandbox', '--no-zygote' ] })
    const page = await browser.newPage();
    await page.setContent(htmlContent);
    const pdfBuffer = await page.pdf();
    await browser.close();

    // Send the PDF as a response
    res.contentType('application/pdf');
    res.send(pdfBuffer);
    //   res.send(htmlContent);
  } catch (error) {
    res.send(error);
  }
}





module.exports = {
    listSerbill,
    storeSerbill,
    findSerbill,
    updateSerbill,
    deleteSerbill,
    Servbillinv,
    Servsearch,
    Pdfgenerate

};               



