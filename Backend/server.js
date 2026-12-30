const express = require('express');
const app = express();
require('dotenv').config();
app.use(express.json());
app.use('/',require("./routes/services.route"));
app.get('/test',async(req,res)=>{
    try{
    const test = await require("./Config/test-connection").testConnection();
    if(!test){
        return res.status(500).json({message:"AWS not conntected"});
    }
   return  res.json({message:"Hello We are starting you Project", AWS_D:test});
    }catch(error){
      return res.status(500).json({Message:"Error in server"});
    }finally{
        
    }
})

app.listen(3000,()=>{
console.log("Server is running on port 3000");
});