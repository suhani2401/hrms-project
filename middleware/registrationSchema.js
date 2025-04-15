const joi = require("joi");

const registrationSchema = joi.object({
  fname: joi.string().required(),
  lname: joi.string().required(),
  email: joi.string().email().required(),
  phone: joi
    .string()
    .pattern(new RegExp(/^[0-9]{10}$/))
    .required().messages({
      'string.pattern.base': 'phone is invalid'}),
    emergency_phone:
     joi
    .string()
    .regex(/^[0-9]{10}$/)
    .required().messages({
      'string.pattern.base': 'emergency phone is invalid'}),
    expt_ctc: joi
    .string()
    .required()
    .regex(/^[0-9]{1,3}$/).messages({
      'string.pattern.base': 'Please enter valid expeted ctc'}),

      dob: joi.string().required(),
      gender: joi.string().required(),
  marital_status: joi.string().required(),
  state: joi.string().required(),
  city: joi.string().required(),
  zip_code: joi
  .string()
  .required()
  .regex(/^[0-9]{6}$/).messages({
    'string.pattern.base': 'Please enter valid ZipCode'}),
  
  address: joi.string().required(),





  qualification: joi.array().items(joi.string().required()).required().messages({
      'string.empty': 'Enter valid qualification'}),
  board: joi
    .array()
    .items(joi.string().required())
    .required().messages({
      'string.empty': 'Enter valid board'}),
  passing_year: joi
    .array()
    .items(joi.number().required())
    .required().messages({
      'string.empty': 'Enter valid passing year'}),
  percentage: joi
    .array()
    .items(joi.string().required())
    .required().messages({
      'string.empty': 'Enter valid percentage'}) ,


  company_name: joi.array().items(joi.string().required()),
  from_date: joi
    .array()
    .items(joi.number().required()),
  to_date: joi
    .array()
    .items(joi.number().required())
  ,
  designation: joi
    .array()
    .items(joi.string().required())
  ,
});

module.exports = { registrationSchema };
