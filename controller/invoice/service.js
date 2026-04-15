
const Order=require("../order/orderschema")
const Product=require("../product/productschema")









const addInvoice = async (req,res)=>{
    // let products = await Product.find({});
    let invoice = await Order.find().sort({number:-1});
    let nextInvoiceNumber = 1;
    if(invoice.length > 0){
        nextInvoiceNumber = invoice[0].number + 1;
    }
    // console.log(nextInvoiceNumber);
    // console.log(products);
    return   nextInvoiceNumber;
    // return nex
}
module.exports={addInvoice}