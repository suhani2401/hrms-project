const joi = require("joi");

const registrationSchema = joi.object({
  fname: joi.string().required(),
  lname: joi.string().required(),
  email: joi.string().email().required(),
  gender: joi.string().required(),
  address: joi.string().required(),
  state: joi.string().required(),
  city: joi.string().required(),
  phone: joi
    .string()
    .pattern(new RegExp(/^[0-9]{10}$/))
    .required(),
  emergency_phone: joi
    .string()
    .regex(/^[0-9]{10}$/)
    .required(),
  dob: joi.string().required(),
  zip_code: joi
    .string()
    .required()
    .regex(/^[0-9]{6}$/),
  expt_ctc: joi
    .string()
    .required()
    .regex(/^[0-9]{6,10}$/),
  marital_status: joi.string().required(),
  qualification: joi.array().items(joi.string().required()).required(),
  board: joi
    .array()
    .items(joi.string().required())
    
    .required(),
  passing_year: joi
    .array()
    .items(joi.string().required())
    
    .required(),
  percentage: joi
    .array()
    .items(joi.string().required())
    
    .required(),
});

module.exports = { registrationSchema };
