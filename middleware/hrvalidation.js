const joi = require('joi')
const { generalResponse } = require('../helper/generalResponse')

const passwordSchema = joi.object({
    password : joi.string().required(),
    confirm_password : joi.string().required()
})

const validatePassword = (req,res,next)=>{
    const data = req.body
    console.log("entered mddleware");
    let { error } =passwordSchema.validate({
        password : data.password,
        confirm_password : data.confirm_password
    },{
        abortEarly:false
    })
    if(error){
        const errors = error.details.map((err)=>err.message);
        console.log(errors);
        return res.status(400).json(generalResponse(errors))
    }
    next();

}
module.exports = {validatePassword};