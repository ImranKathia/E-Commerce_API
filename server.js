import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
//import { User } from "./Models/User.js";
//import { register } from "./Controllers/user.js";
import userRouter from "./Routes/user.js";
import productRouter from "./Routes/product.js";
import cartRouter from "./Routes/cart.js"
import { config } from "dotenv";
const app=express();

app.use(bodyParser.json())

// .env setup
config({path:".env"})
//user route
app.use("/api/user",userRouter)
//product route
app.use("/api/product",productRouter)
// cart router
app.use("/api/cart",cartRouter)
//home route
app.get("/",(req,res)=>{
    res.json({message:"This is home route working"})
})

mongoose.connect(process.env.MONGO_URI
    ,{
    dbName:"E_Commerce",
}
).then(()=>console.log("MongoDb Connected...!")).catch((err)=>console.log(err))

const port=process.env.PORT;
app.listen(port,()=>console.log(`server running at port ${port}`))