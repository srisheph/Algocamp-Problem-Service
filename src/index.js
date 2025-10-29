const express=require('express');
const bodyParser=require('body-parser');
const {PORT}=require('./config/server.config')
const app=express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.text());

//adding a route to check if the service is alive or not
app.get('/ping',(req,res)=>{
    return res.json({message:'Problem Service is alive'});
});





//CALLABCK FUNCTION telling the server to start at port 5000
app.listen(PORT,()=>{
console.log(`Server Started at PORT: ${PORT}`);
});