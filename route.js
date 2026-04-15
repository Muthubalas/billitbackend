const express=require("express");
const puppeteer = require('puppeteer');
const twilio = require('twilio');
const router=express.Router();
const sample=require("./controller/product/index")
const invoice=require("./controller/order/index")
// const uploadfile=require("../api/controller/whatsapp")
const add=require("./controller/invoice/index")
const login=require("./controller/login/index")
const multer = require('multer');
// const generatePDF = require('./controller/whatsapp');
const fs = require('fs');
const PDFDocument = require('pdfkit'); 
const req = require("express/lib/request");
// const uploadController = require('../api/controller/whatsapp');
const upload = multer({ dest: 'uploads/' });
// const twilioService = require('./../api/twilio');



const serv = require("./controller/serviceController");








let rou=(exp)=>{
    router.post("/save",sample.save)
    router.post("/saveinvoice",invoice.saveinvoice)
    router.get("/addinvoice",add.addInvoice)
    router.post("/listinvoice",invoice.listinvoice)
    router.post("/savelogin",login.savelogin)
    router.post("/mon",invoice.getm)
    router.post("/getuser",login.getuser)
    router.put("/update",sample.update)
    router.post("/delete",sample.todelete)
    router.get("/getproduct",sample.getproduct)
    router.get("/get",invoice.getlist)
    router.get("/testing",serv.listService);
exp.use("/api",router)


}
module.exports=rou

