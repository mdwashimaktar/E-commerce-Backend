import express from 'express'
import mongoose from 'mongoose'; 
import bodyParser from "express";
import userRouter from "./Routers/user.js"
import productRouter from './Routers/product.js'
import cartRouter from './Routers/cart.js'

import {config} from "dotenv";

const app= express();

app.use(bodyParser.json());

//.env setup

config({path:".env"});

//user router
app.use('/api/user',userRouter)

//product router
app.use('/api/product',productRouter)

// cart router
app.use('/api/cart',cartRouter)

mongoose.connect(process.env.MONGO_URL,{
    dbName:"Nodejs_Mastery_Course_E_Commerce_API"
}).then(()=>console.log("MongoDb Connected..!")).catch((err)=>console.log(err));



app.get('/',(req,res)=>{
    res.json({message:"This is home route working"});
})

const port = process.env.PORT;
app.listen(port,()=>console.log(`server is running on ${port}`))