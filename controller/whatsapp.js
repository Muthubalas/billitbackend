// const multer = require('multer');
// const upload = multer({ dest: 'uploads/' });
// const twilioService = require('./../twilio');

// function uploadPDF(req, res) {
//   const { phoneNumber } = "+916380265178";
//   const { filename } = req.file;
//   console.log(filename);

//   // Assuming you have your Twilio credentials stored securely.
//   twilioService.sendPDFViaWhatsApp(phoneNumber, filename);

//   res.send('PDF sent successfully');
// }

// function uploadPDF(req, res, filename) {
//     const phoneNumber = "+916380265178";
//     console.log(filename);
  
//     // Assuming you have your Twilio credentials stored securely.
//     twilioService.sendPDFViaWhatsApp(phoneNumber, filename);
  
//     res.send('PDF sent successfully');
//   }

// module.exports = {
//   uploadPDF,
// };
// const path = require('path');

// const puppeteer = require('puppeteer');

// (async () => {
//   const browser = await puppeteer.launch({ headless: false }); // You can set it to true if you don't want to see the browser UI
//   const page = await browser.newPage();
//   await page.goto('https://web.whatsapp.com');

//   // Wait for the user to scan the QR code
//   await page.waitForSelector('._1awRl');

//   // Replace the following selectors with the appropriate selectors of your chat and file input
//   const chatSelector = 'span[title="YOUR_CONTACT_NAME"]';
//   const attachmentButton = 'div[title="Attach"]';
//   const fileInput = 'input[type="file"]';

//   // Click on the chat
//   await page.click(chatSelector);

//   // Click on the attachment button
//   await page.click(attachmentButton);

// const fileToUpload = path.join(__dirname, 'example.pdf'); 
//   const input = await page.$(fileInput);
//   input.uploadFile(fileToUpload);

//   // Wait for a few seconds to ensure the file is uploaded
//   await page.waitForTimeout(5000);

//   // Click on the send button
//   const sendButton = 'span[data-icon="send"]';
//   await page.click(sendButton);

//   // Wait for a few seconds before closing the browser
//   await page.waitForTimeout(3000);

//   await browser.close();
// })();



// require('dotenv').config();

// const accountSid = process.env.TWILIO_ACCOUNT_SID; 
// console.log(accountSid);
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// console.log(authToken);
// const client = require('twilio')(accountSid, authToken);

// // Replace 'YOUR_PHONE_NUMBER' and 'RECIPIENT_PHONE_NUMBER' with the appropriate numbers
// const from = 'whatsapp:+14155238886'; // Replace with your Twilio phone number

// const to = 'whatsapp:+916380265178';

// client.messages
//   .create({
//     body: 'Hello from Twilio!',
//     from: from,
//     to: to
//   })
//   .then(message => console.log(message.sid))
//   .catch(error => console.error(error));

