const joi = require('joi')
const { sendResponse } = require('../helper/sendResponse')
const { name } = require('ejs')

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
     //   member_id: joi.array().items(joi.string()),
        member_emp_id:joi.array().items(joi.string()),
        member_name:joi.array().items(joi.string()),
        role:joi.array().items(joi.string()),
    })

//   company_name: joi.array().items(joi.string()),
//   from_date: joi
//     .array()
//     .items(joi.number()),
//   to_date: joi
//     .array()
//     .items(joi.number())
//   ,
//   percentage: joi
//     .array()
//     .items(joi.string())
//   ,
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
        next();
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




const interViewScheduleVal=(req,res,next)=>{
    console.log("insdie schedule validation..........");

    console.log(req.body);

    const schema=joi.object({
        interview_venue:joi.string().regex(/^.*\S*.*$/).required().trim(),
        interview_date:joi.date().iso().required(),
        interview_time:joi.string().regex(/^.*\S*.*$/).required().trim(),
        interviewer:joi.string().regex(/^.*\S*.*$/).required().trim(),

    })

    let {error}=schema.validate({
        interview_venue:req.body.interview_venue,
        interview_date:req.body.interview_date,
        interview_time:req.body.interview_time,
        interviewer:req.body.interviewer

    })

    if(error){
        const errors = error.details.map((err)=>err.message);
        console.log(errors);
        return sendResponse(res,500,"error in validation",{
            error: errors
        })
    }
    else{
        console.log("data is validated.......");
        next()
    }



}



const validateOnboard=(req,res,next)=>{
    console.log("inside validateOnboard");
    console.log(req.body);

    const schema=joi.object({
        department:joi.required(),
        designation:joi.string().required(),
        given_ctc:joi.string().required(),
        joining:joi.string().required()
    })

    let {error}=schema.validate({
        department:req.body.department,
        designation:req.body.designation,
        given_ctc:req.body.given_ctc,
        joining:req.body.joining,
    })

    if(error){
        console.log("error in validation.....");

        const errors = error.details.map((err)=>err.message);
        console.log(errors);
        return sendResponse(res,500,"error in validation",{
            error: errors
        })

    }
    else{
        console.log("validation done...");
        next();
    }

}



const validatePermission=(req,res,next)=>{
    console.log("inside validatePermission");

    console.log(req.body);

    const schema=joi.object({
        batch_time:joi.valid("9:30am to 7:30pm","10:30pm to 8:30am").required(),
        WFH_allow:joi.valid("Yes","No").required()
    })

    let {error}=schema.validate({
        batch_time:req.body.batch_time,
        WFH_allow:req.body.WFH_allow
    })

    if(error){

        const errors = error.details.map((err)=>err.message);
        console.log(errors);
        return sendResponse(res,500,"error in validation",{
            error: errors
        })
    }
    else{
        console.log("validation done...");
        next();
    }


}



module.exports = {validatePassword,holidayValidation,validationForTeam,interViewScheduleVal,validateOnboard,validatePermission};
