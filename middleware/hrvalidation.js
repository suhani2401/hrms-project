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
const holidayValidation = (req,res,next)=>{
const data = req.body;
console.log(data);
let {error} = holidaySchema.validate({
    holiday_name : data.holiday_name,
    holiday_date : data.holiday_date
},{
    abortEarly:false
})
if(error){
    const errors = error.details.map((err)=>err.message);
    console.log(errors);
    return sendResponse(res,500,"error in holiday validation",{
        error: errors
    })
}
next();
}

const validationForTeam=(req,res,next)=>{
    console.log("inside team validation...........");

    console.log(req.body);

    const teamValSchema=joi.object({
        emp_id:joi.string().required(),
        name:joi.string().required(),
        team_name:joi.string().required(),
        // member_id:joi.string().required(),
        member_emp_id:joi.string().required(),
        member_name:joi.string().required(),
        role:joi.string().required()
    })

    let {error}=teamValSchema.validate({
        emp_id:req.body.emp_id,
        name:req.body.name,
        team_name:req.body.team_name,
        // member_id:req.body.member_id,
        member_emp_id:req.body.member_emp_id,
        member_name:req.body.member_name,
        role:req.body.role,
    })
    if(error){
        // console.log(error);
        // return sendResponse(res,500,"error from team validation",{error:error})

        console.log(error.details);
        const errors = error.details.map((err)=>err.message);
        console.log(errors);
        return sendResponse(res,500,"error in validation",{
            error: errors
        })

    }

    else{
        next()
    }

}
const passwordSchema1 = joi.object({
    password : joi.string().required(),
    confirm_password : joi.string().required()
})

const holidaySchema = joi.object({
    holiday_name : joi.string().required(),
    holiday_date : joi.date().required()
})


module.exports = {validatePassword,validationForTeam,holidayValidation};