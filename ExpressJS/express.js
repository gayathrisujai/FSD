const express = require('express');
const app = new express();
const PORT = 3000;
// Application level middleware
app.get('/',(req,res)=>{
    res.send('This is my login page');
})
app.get('/home',(req,res)=>{
    res.send('This is my home page');
})

app.listen(PORT, () => {
    console.log(`Server is listening on PORT ${PORT}`);
})