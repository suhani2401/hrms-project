const joi = require("joi");
const { sendResponse } = require("../helper/sendResponse");

const emp_leave_validation = joi.object({
  leave_type: joi.string().required(),
  date: joi.string().required(),
  leave_reason: joi.string().required(),
  half: joi
    .string()
    .required()
    .pattern(new RegExp(/^[01]$/)),
});

async function empLeaveValidation(req, res, next) {
  try {
    console.log("i am inside empLeaveValidation");
    const { leave_type, date, leave_reason, half } = req.body;
    const response =await emp_leave_validation.validateAsync({
      leave_type,
      date,
      leave_reason,
      half,
    });
    console.log(response,"i am response from empLeaveValidation middleware");
    next();
  } catch (error) {
    console.log(error,"error from empLeaveValidation middleware");
    console.log("error in registration validation", error.details[0].message);
    
    sendResponse(res, 500, error.details[0].message);
  }
}

module.exports = empLeaveValidation ;
