const express=require('express');

const path=require('path');

const app=express();

app.use(express.static('public'));

app.listen(3200,()=>{
    console.log("server is running on port:3200");
});