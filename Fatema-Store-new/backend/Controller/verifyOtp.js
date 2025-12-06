const {StatusCodes} = require('http-status-codes');
const UserSchema = require('../models/User'); 
const client = require("twilio")(process.env.ACC_SID, process.env.AUTH_TOKEN);
const custError = require('../Errors');


const sentOtp = async (req,res) => { 
    const {phoneno,email} = req.body?.payload;
    console.log(req.body?.payload);
    
     
    try {
        const isPresent = await UserSchema.find({phoneno:phoneno,email:email});
        
        if(isPresent.length>=1 ){
            throw new custError.NotFoundError("Email or Phone Number already existed");
        }
        const verifications = await client.verify.v2.services(process.env.VERIFY_SID).verifications.create({ to: `${phoneno}`, channel: "sms" });  

        console.log(verifications);
        
    } catch (error) {  
        
        throw new custError.BadRequestError(error?.message);
    }
    res.status(StatusCodes.OK).json("Otp send successfully.");
};


const recieveOtp = async(otp,phoneno)=>{ 
      
    try {
        
        const verificationChecks = await client.verify.v2.services(process.env.VERIFY_SID).verificationChecks.create({ to:phoneno, code:otp }); 
          
        
        if(verificationChecks.status!=='approved'){
            throw new custError.unauthorized('OTP is not correct');
        }
    } catch (error) { 
        throw new custError.unauthorized(error?.message);
    }
     
    return "approved";
}

module.exports = {sentOtp,recieveOtp};











