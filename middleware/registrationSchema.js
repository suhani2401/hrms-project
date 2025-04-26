const joi = require("joi");

const registrationSchema = joi.object({
  fname: joi.string().required().pattern(new RegExp(/^[A-Z]+$/i)).message("Name should only contain alphabets"),
  lname: joi.string().required().pattern(new RegExp(/^[A-Z]+$/i)).message("Last name should only contain alphabets"),
  email: joi.string().email().required(),
  phone: joi
    .string()
    .pattern(new RegExp(/^[0-9]{10}$/)).message("Phone no is not valid")
    .required(),
    emergency_phone: joi
      .string()
      .regex(/^[0-9]{10}$/).message("Emergency Phone no is not valid")
      .required(),
    expt_ctc: joi
      .string()
      .required()
      .regex(/^\d*\.?\d*$/).message("Expected CTC must be number"),
      dob: joi.string().required(),
  gender: joi.string().required(),
  marital_status: joi.string().required(),
  state: joi.string().required(),
  city: joi.string().required(),
  zip_code: joi 
    .string()
    .required()
    .regex(/^[0-9]{6}$/).message("ZipCode must be 6 digit"),
  address: joi.string().required(),
  qualification: joi.array().items(joi.string().pattern(new RegExp(/^[A-Z|.]+$/i)).message("Invalid Qualification").required()).required(),
  board: joi
    .array()
    .items(joi.string().pattern(new RegExp(/^[A-Z]+$/i)).message("Invalid Board").required())
    .required(),
  passing_year: joi
    .array()
    .items(joi.string().pattern(new RegExp(/^[0-9]{4}$/)).message("Invalid Passing Year").required())
    .required(),
  percentage: joi
    .array()
    .items(joi.string().regex(/^[1-9][0-9]{1,3}$/).message("Unexpected Percentage").required())
    .required(),

  //cvFile: joi.string().required(),
  company_name: joi.array().items(joi.string().pattern(new RegExp(/^[A-Z]+$/i)).message("Company Name is not valid")),
  from_date: joi
    .array()
    .items(joi.number()),
  to_date: joi
    .array()
    .items(joi.number())
  ,
  designation: joi
    .array()
    .items(joi.string().pattern(new RegExp(/^[A-Z]+$/i)).message("Invalid designation"))
  ,
});

module.exports = { registrationSchema };
