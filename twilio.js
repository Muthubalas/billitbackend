


const twilio = require('twilio');
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID; 
// console.log(accountSid);
const authToken = process.env.TWILIO_AUTH_TOKEN;
// const url = require('url');
// const urlString = `https://www.example.com/path?query=example+${invoice.pdf}`;
// const parsedUrl = url.parse(urlString);
// console.log(parsedUrl);

// const fromPhoneNumber = '+18328502497'; // Your Twilio phone number
// // const toPhoneNumber = '+919787598680';   // Recipient's phone number
// const toPhoneNumber = '+916380265178';
// // const toPhoneNumber = '+919445829698';
// const accountSid = process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);

client.messages
      .create({
        from: 'whatsapp:+14155238886',
        body: 'Hello there!',
        to: 'whatsapp:+916380265178'
       })
      .then(message => console.log(message.sid));

// const client = twilio(accountSid, authToken);

// client.messages
//       .create({
//          from: '+18328502497',
//          body: 'Ahoy! This message was sent from my Twilio phone number!',
//          to: '+916380265178'
//        })
//       .then(message => console.log(message.body));

// client.messages.create({
//   from: fromPhoneNumber,
//   to: toPhoneNumber,
//   body: urlString
// }).then((message) => console.log(message.sid));   

// import Vonage from 'vonage';

const { Vonage } = require('@vonage/server-sdk');

// const vonage = new Vonage({
//   applicationId: VONAGE_APPLICATION_ID,
//   privateKey: VONAGE_APPLICATION_PRIVATE_KEY_PATH
// });


// const Vonage = require('@vonage/server-sdk');

// const vonage = new Vonage( apiKey,apiSecret)

    
//   let text = "👋Hello from Nexmo";
  
//   vonage.message.sendSms("Nexmo", "TO_NUMBER", text, {
//     type: "unicode"
//   }, (err, responseData) => {
//     if (err) {
//       console.log(err);
//     } else {
//       if (responseData.messages[0]['status'] === "0") {
//         console.log("Message sent successfully.");
//       } else {
//         console.log(`Message failed with error: ${responseData.messages[0]['error-text']}`);
//       }
//     }
//   })
// const axios = require('axios');


// // vonage.messages
// //   .send({
// //     text: text,
// //     message_type: "text",
// //     to: TO_NUMBER,
// //     from: FROM_NUMBER,
// //     channel: "sms",
// //   })
// //   .then((resp) => console.log(resp.message_uuid))
// //   .catch((err) => console.error(err));
// const apiKey= process.env.API_KEY;
// // console.log(apiKey);
//  const apiSecret= process.env.API_SECRET
// const data = {
//     from: 'Vonage APIs',
//     text: 'he he he he',
//     to: '+919787598680',
//     // to:'+916380265178',
//     api_key: apiKey,
//     api_secret: apiSecret,
//   };
  
//   axios.post('https://rest.nexmo.com/sms/json', null, { params: data })
//     .then((response) => {
//       console.log('Message sent successfully:', response.data);
//     })
    // .catch((error) => {
    //   console.error('Error sending message:', error.response ? error.response.data : error.message);
    // });



//     const twilio = require('twilio');
//     require('dotenv').config();



// const accountSid =  process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;


// const client = twilio(accountSid, authToken);

// const recipientPhoneNumber = '+916380265178'; // Replace with the desired recipient's phone number
// const from='+18328502497'

// client.messages
//   .create({
//     body: 'Hello, this is your SMS message!',
//     from: from, // Twilio phone number
//     to: recipientPhoneNumber // Use the recipientPhoneNumber variable here
//   })
//   .then((message) => {
//     console.log('Message sent:', message.sid);
//   })
//   .catch((error) => {
//     console.error('Error sending message:', error);
//   });


// client.calls
//       .create({
//          url: 'http://demo.twilio.com/docs/voice.xml',
//          to: '+916380265178',
//          from: '+18328502497'
//        })
//       .then(call => console.log(call.sid));



 

// const twilio = require('twilio');
// require('dotenv').config();


// // Your Twilio Account SID and Auth Token

// require('dotenv').config();

// const accountSid = process.env.TWILIO_ACCOUNT_SID; 
// // console.log(accountSid);
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// // console.log(authToken);
// const client = require('twilio')(accountSid, authToken);

// // Replace 'YOUR_PHONE_NUMBER' and 'RECIPIENT_PHONE_NUMBER' with the appropriate numbers
// const from = 'whatsapp:+14155238886'; // Replace with your Twilio phone number
// // const from='+18328502497'
// const to = 'whatsapp:+916380265178';

// client.messages
//   .create({
//     body: 'Hello from Twilio!',
//     from: from,
//     to: to
//   })
//   .then(message => console.log(message.sid))
//   .catch(error => console.error(error));