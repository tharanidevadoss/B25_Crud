const mongoose=require('mongoose')
require('dotenv').config();
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGOURL)
        console.log("DB ConNECTED");
        
    }
    catch(err){
        console.log(err);
        
    }
}
module.exports=connectDB;