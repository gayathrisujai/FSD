const express=require('express');
const app=new express()

const rout=require('./route/employee');
app.use('/home',rout);

require('dotenv').config();
const port=process.env.PORT;

require('./db/connection');

app.listen(port,()=>{
    console.log(`server strated an port ${port}`);
})