
const {getAllResourcesList}= require("../service/resourceQuery");
const getAllServices= async(req,res)=>{
    try{
    const services = await getAllResourcesList();
    console.log("services: ",services)
    if(services==null || Object.keys(services).length===0){
        return res.json({message:"No Services Found"});
    }
    return res.status(200).json({message:"Services Found",data:services});
    }catch(error){
 return res.status(500).json({message:"Error Occured",error:error})
    }
    finally{
      console.log("Request Completed for /Services Endpoint");
    }
}
module.exports= {
  getAllServices
};