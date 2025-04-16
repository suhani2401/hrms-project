
const joi = require("joi");
const { sendResponse } = require("../helper/sendResponse");
const emp_exp_val=joi.object({
  title:joi.string().required(),
  description:joi.string().required(),
  category:joi.string().required(),
  amount:joi.string().required().pattern(new RegExp(/^[0-9]*$/)).message("Amount must be in Digit"),
  bill_date:joi.string().required(),
  merchent:joi.string().required(),
  payment_method:joi.string().required()
});

async function empExpVal(req,res,next) {
  try {
    console.log("i am inside empExpVal middleware");
    const{title,description,category,amount,bill_date,merchent,payment_method}=req.body;
    const response= await emp_exp_val.validateAsync({title,description,category,amount,bill_date,merchent,payment_method});
    console.log(response,"i am response from empExpVal middleware");
    next();
    
  } catch (error) {
    console.log(error,"error from empExpVal middleware");
    console.log("error in empExpVal validation", error.details[0].message);
    
    sendResponse(res, 500, error.details[0].message);
  }
}

module.exports=empExpVal;