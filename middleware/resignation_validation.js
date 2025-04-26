const joi = require("joi");
const { sendResponse } = require("../helper/sendResponse");
const resign_val = joi.object({
  emp_id: joi.string().required(),
  emp_name: joi.string().required(),
  contact: joi.string().required(),
  email: joi.string().required().email(),
  reason: joi.string().required(),
});

async function resignationValidation(req, res, next) {
  try {
    console.log("i am inside resignationValidation");
    const { emp_id, emp_name, contact, email, reason } = req.body;
    const response =await resign_val .validateAsync({
      emp_id,
      emp_name,
      contact,  
      email,
      reason,
    });
    console.log(
      response,
      "i am response from resignationValidation middleware"
    );
    next();
  } catch (error) {
    //console.log(error, "error from resignationValidation middleware");
    console.log("error in resignationValidation", error.details[0].message);

    sendResponse(res, 500, error.details[0].message);
  }
}


module.exports = resignationValidation;