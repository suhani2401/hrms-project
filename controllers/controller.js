// exports.homePage = (req,res)=>{
//     res.send("hello...")
// }

const db = require("../config/db");
const { registrationSchema } = require("../middleware/joiSchema");
const bcrypt=require("bcrypt");


function homePage(req,res){
    res.send("hello")
}

            // -------------------  VALIDATING USER -------------------

async function validateUserData(req,res,next) {


    console.log("user registration for data: ",req.body);;


    try{


            //   -------- data validation for user basic details: -----------------

        const { fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status}=req.body;
        
        let response=await registrationSchema.validateAsync({fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status})
        
        console.log("response from joi: ",response);
        console.log("data validated...");
        next()



        // -----------   data validation for user experiance -------------

        





    }
    catch(error){

        console.log("Error in validation: ",error);
        // console.log("Error message: ",error.details[0].message);

    }


    
}


            // ----------------     REGISTRATION -------------------
            
async function newRegistration(req,res){

    console.log("user registration form data: ",req.body);;


    const { fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status}=req.body


    // console.log(fname);
    // console.log(dob);
    try{

        // let response=await registrationSchema.validateAsync(fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status)

        // console.log("response from joi: ",response);


        let sql1=`insert into employee_bd ( fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status) values (?,?,?,?,?,?,?,?,?,?,?,?,?) `


       let [result1,index1]= await db.query(sql1,[ fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status]);


       console.log("result from employee basic details : ",result1);  
    //    console.log("index: ",index);





            // -----------   data validation for user experiance -------------

            let expArr=[];

            for(i=0;i<req.body.company_name.length;i++){
                expArr.push([]);
    
                // user id will come here
                expArr[i].push(req.body.company_name[i]);
                expArr[i].push(req.body.from[i]);
                expArr[i].push(req.body.to[i]);;
                expArr[i].push(req.body.designation[i]);
    
            }
    
            console.log("experiance array: ",expArr);
    
            let sql2=`insert into employee_workex (company_name,from_date,to_date,designation) values ? `;
    
            let [result2,index2]=await db.query(sql2,[expArr]);
            console.log("result from work experiance : ",result2);
    
    


    }catch(error){
        
        console.log(error);
    }



}

            // --------------       RESET PASSWORD ------------
async function resetPassword(req,res) {
    


    try{

        console.log("inside the reset password....");
        console.log("password data: ",req.body);
        
        //  ----------------------------------------------------------------------------
        //  we will use cookies for storing the data
        // we need user id from here 
        // according to that we will store the password
        // let assume id=1;
        
        let user_id=16;

        let password=req.body.password;

        //generating the bcrypt password
        const saltRounds = 10;
        const hashPassword = bcrypt.hashSync(password, saltRounds);

        console.log("hash password: ",hashPassword);
        
        let sql1=`update  employee_bd set password="${hashPassword}" where user_id="${user_id}"`;
        
        let[result1,index1]=await db.query(sql1);
        
        console.log(result1);
    }catch(error){
        console.log("Error from reset password: ",error);
    }


}

            // --------------       VALIDATION FOR  RESET PASSWORD
async function resetPassValidation(req,res,next){

    console.log("inside the resetPassValidation....");;

    // we need user id from here 
    // according to that we will store the password
    // let assume id=1;


    console.log("data: ",req.body);

    if(req.body.password==req.body.confrm_password){
        console.log("password validated...");
        next()
    }else{
        console.log("password does not matched...");
    }

}

            // -----------          LOGIN ------------------------
async function validateLogin(req,res) {
    
    // get data from token or cookies
    // we require user-id and password

    try{

        console.log("data for login validation: ",req.body);
        let userPassword=req.body.password
        
        let user_id=req.body.user_id;
        console.log("id for login: ",user_id);
        
        let sql=`select * from employee_bd where email="${user_id}"`;
        // console.log();
        
        let [result,index] = await db.query(sql );
        // console.log("result from login validation: ",index);
        console.log("user is present in database: ",result);
        console.log("length of the data: ",result.length);

        if(result.length==1){

            

            let sql1=`select password from employee_bd where email="${user_id}"` 

            let [result,index]=await db.query(sql1);
            
            let dbPass=result[0].password;
            console.log(dbPass);

            let validatePass=await bcrypt.compare(userPassword,dbPass);
            console.log("result from password validation: ",validatePass);

            if(validatePass)
            {
                console.log("password validated: ",validatePass);
                
                // setting cookie
                res.cookie("userId",req.body.user_id)
                res.json("password validated...")


            }
            else{
                console.log("password invalid");
                res.json("Invalid credentials")
            }
        





        }





    }
    catch(error){
        console.log("Error: ",error);
    }


}

            // -----------------    CHECKING COOKIE   ----------------------------
async function getCookie(req,res) {
    console.log("fetching cookie data: ");
    console.log(req.cookies);
    let email=req.cookies.userId
    console.log("email of the user: ",email);
    // res.clearCookie('fname');

    // res.cookie("fname",data.fname)
}

            // --------------------- LEAVE FORM ------------------------------------
async function submitLeave(req,res) {
    
    try{

        console.log("data of leave application : ",req.body);
        
        // user id from cookie
    let user_email=req.cookies.userId;
    console.log("user email :",user_email);

    // let user_id

    let sql1= `select user_id from employee_bd where email="${user_email}"`
    let [result1,index1]=await db.query(sql1)
    console.log("User id :",result1[0].user_id);
    
    let user_id=result1[0].user_id

    let {leave_type,leave_reason,start_date,end_date,status}=req.body;

    let sql=`insert into employee_leaves(user_id,leave_type,leave_reason,start_date,end_date,status) values 
    ("${user_id}","${leave_type}","${leave_reason}","${start_date}","${end_date}","${status}")`;

    let [result2,index2]=await db.query(sql);
    console.log("data inserted into leave table: ",result2);
    }
    catch(error){
        console.log("Error from submit Leave",error);
        
    }

}


            // --------------------  EXPENSE  FORM --------------------------------
async function submitExpense(req,res) {
    console.log("inside the expense form...");


    try{

        
        // ----------- FETCHING USER ID -------------
        let user_email=req.cookies.userId;

    let sql1= `select user_id from employee_bd where email="${user_email}"`
    let [result1,index1]=await db.query(sql1)
    console.log("User id :",result1[0].user_id);
    
    let user_id=result1[0].user_id


    //  --------------------- SETTING FORM DATA -----------------------

    console.log("Data from expense form: ",req.body);

    let {title,category,description,amount,bill_date,payment_method,approve_status}=req.body;

    let sql2=`insert into employee_expenses (user_id,title,category,description,amount,bill_date,payment_method,approve_status) 
    values ("${user_id}","${title}","${category}","${description}","${amount}","${bill_date}","${payment_method}","${approve_status}")`

    let [result2,index2]=await db.query(sql2);

    console.log("data inserted expense form: ",result2);

    }
    catch(error){
        console.log("Error in expense form: ",error);
    }


}



module.exports={newRegistration,homePage,validateUserData,resetPassword,resetPassValidation,validateLogin,getCookie,submitLeave,submitExpense}