const joi = require("joi");

const registrationSchema = joi.object({
  fname: joi.string().required().pattern(new RegExp(/^[A-Z]+$/i)).message("Name should only contain alphabets"),
  lname: joi.string().required().pattern(new RegExp(/^[A-Z]+$/i)).message("Last name should only contain alphabets"),
  email: joi.string().email().required(),
  gender: joi.string().required(),
  address: joi.string().required(),
  state: joi.string().required(),
  city: joi.string().required(),
  phone: joi
    .string()
    .pattern(new RegExp(/^[0-9]{10}$/)).message("Phone no is not valid")
    .required(),
  emergency_phone: joi
    .string()
    .regex(/^[0-9]{10}$/).message("Emergency Phone no is not valid")
    .required(),
  dob: joi.string().required(),
  zip_code: joi
    .string()
    .required()
    .regex(/^[0-9]{6}$/).message("ZipCode must be 6 digit"),
  expt_ctc: joi
    .string()
    .required()
    .regex(/^[0-9]{1,3}$/).message("Expected CTC must be number"),
  marital_status: joi.string().required(),
  qualification: joi.array().items(joi.string().required()).required(),
  board: joi
    .array()
    .items(joi.string().required())
    .required(),
  passing_year: joi
    .array()
    .items(joi.number().required())
    .required(),
  percentage: joi
    .array()
    .items(joi.string().required())
    .required(),

  //cvFile: joi.string().required(),
  company_name: joi.array().items(joi.string()),
  from_date: joi
    .array()
    .items(joi.number()),
  to_date: joi
    .array()
    .items(joi.number())
  ,
  percentage: joi
    .array()
    .items(joi.string())
  ,
});

module.exports = { registrationSchema };
