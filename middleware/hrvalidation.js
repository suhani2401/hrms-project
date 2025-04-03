const joi = require('joi')
const { sendResponse } = require('../helper/sendResponse')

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
        return sendResponse(res,500,"error in validation",{
            error: errors
        })
    }
    next();

}
module.exports = {validatePassword};