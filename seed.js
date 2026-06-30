const mongoose=require("mongoose");
const Product=mongoose.model("Product",{
name:String,description:String,price:Number,image:String
});
mongoose.connect("mongodb://127.0.0.1:27017/mini_ecommerce")
.then(async()=>{
 await Product.deleteMany();
 await Product.insertMany([
 {name:"Laptop",description:"Powerful laptop",price:55000,image:"https://via.placeholder.com/200"},
 {name:"Smart Phone",description:"Latest smartphone",price:25000,image:"https://via.placeholder.com/200"},
 {name:"Headphones",description:"Wireless headphones",price:3000,image:"https://via.placeholder.com/200"}
 ]);
 console.log("Products added");
 process.exit();
});