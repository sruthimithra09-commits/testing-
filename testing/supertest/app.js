const express=require('express')
const app=express();

app.get('/hello',(req,res)=>{
    res.status(200).json({
        message:"hello student"
    })
})   
   app.get('/welcome',(req,res)=>{
    res.status(200).json({
        message:"welcome Nethu"
    })
})
module.exports=app