require("dotenv").config();
const express = require ('express')
const mongoosh = require ('mongoose')
const connectDb = require ("./utils/db")



const app = express()
const PORT = 3020

// const mongoURI = 
// 'mongodb+srv://nadeem59773:nadeemdb@cluster0.evihmhi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// mongoosh.connect(mongoURI)

app.get("/", (req , res)=>{
    res.send("server is running")
})

 connectDb().then(() => {
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
    
})
})