const con = require("../config/db");
const {sendResponse} = require("../helper/sendResponse");


exports.user_profile = async(req,res) => {
    try{
    const user_id = req.body.user_id

    const query1 = `select * from employee_bd where user_id = ${user_id}`;
    const [data] = await con.query(query1);

    sendResponse(res,200,"profile fetched successfully", data)
    }
    catch{
        sendResponse(res,500,"error in fetching user")
    }
}



exports.hotline2 = async(req, res) => {
    try{



        

         //--------------------------------------------------Offline---------------------------------------------
    const query14 = `select distinct(eb.user_id) from employee_bd eb left join employee_checkin ec on eb.user_id = ec.user_id left join employee_leaves el on eb.user_id = el.user_id where (checkout_time is not null and date(checkin_time) = curdate())or (leave_type != 'wfh' and status = 'approved' and date(leave_date) = curdate());`
    
    const [offlineData] = await con.query(query14)


    const array4 = [];  
    offlineData.forEach(item => {
        array4.push(item.user_id);
    })
    // console.log(array4);

    if(array4.length != 0){
        // array = array.concat(array4)
    const query24 = `update employee_bd set cur_status = 'Offline' where user_id in (${array4})`
    await con.query(query24);
    }

    let offline_length = array4.length;

    console.log('ofline_length', array4);
    // console.log('length of array1', array4);



         //-------------------------------------------------On Leave------------------------------------------------
         const query15 = `select distinct(eb.user_id) from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id where leave_type != 'wfh' and status = 'approved' and date(leave_date) = curdate();`
    
         const [onLeaveData] = await con.query(query15);
     
         const array5 = [];
         onLeaveData.forEach(item => {
             array5.push(item.user_id);
         })
     
         if(array5.length != 0){
             // array = array.concat(array5)
         const query25 = `update employee_bd set cur_status = 'OnLeave' where user_id in (${array5})`
         await con.query(query25);
         }
     
         // const onLeave_length = array5.length;
     
         console.log("onLeave_length", array5);



        //--------------------------------------------------On Break--------------------------------------------------
        const query12 = `select distinct(eb.user_id) from employee_bd eb left join employee_breakin bb on eb.user_id = bb.user_id left join employee_checkin ec on eb.user_id = ec.user_id where checkout_time is null and breakout_time is null and date(checkin_time) = curdate() and date(breakin_time) = curdate();`
    
        const [OnBreakData] = await con.query(query12)
    
        const array2 = [];
        OnBreakData.forEach(item => {
            
            array2.push(item.user_id);
        })
    
        if(array2.length != 0){
            // array = array.concat(array2)
        const query22 = `update employee_bd set cur_status = 'OnBreak' where user_id in (${array2})`
        await con.query(query22);
        }
    
        const onBreak_length = array2.length;
        console.log('onbreak_length', array2);
        
    
            


     //--------------------------------------------------------online---------------------------------------------------------
     var array1 =[];

     if(array2.length != 0){
         const query11 = `select distinct(eb.user_id) from employee_bd eb left join employee_breakin bb on eb.user_id = bb.user_id left join employee_checkin ec on eb.user_id = ec.user_id where (checkout_time is null and date(checkin_time) = curdate()) and eb.user_id not in(${array2})`
         
 
         const [OnlineData] = await con.query(query11)
        //  console.log("inner array", array5);
 
         // const array1 = [];
 
         OnlineData.forEach(item => {
            
                 array1.push(item.user_id);
             })
             // console.log(array1);
 
     }
     else{
         const query11 = `select distinct(eb.user_id) from employee_bd eb left join employee_breakin bb on eb.user_id = bb.user_id left join employee_checkin ec on eb.user_id = ec.user_id where (checkout_time is null and date(checkin_time) = curdate()) `
         
 
         const [OnlineData] = await con.query(query11)
 
         // const array1 = [];
         
         OnlineData.forEach(item => {
           
                 array1.push(item.user_id);
             })
             // console.log(array1);
     }
     // console.log('length of array1', array1.length);
 
     if(array1.length != 0){
         // array = array.concat(array1)
     const query21 = `update employee_bd set cur_status = 'Online' where user_id in (${array1})` 
     await con.query(query21);
     }
 
     const online_length = array1.length;
     console.log('online_length', array1);
     

        


   //---------------------------------------------------wfh-----------------------------------------------------------
    

    const query17 = `select distinct(eb.user_id) from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id left join employee_documents ed on eb.user_id = ed.user_id where leave_type = 'wfh' and status = 'approved' and date(leave_date) = curdate();`
    const [onWFHData] = await con.query(query17);
    
    const array6 = [];
    onWFHData.forEach(item => {
        array6.push(item.user_id);
    })
    const onWFH_length = array6.length;

    var array = [];
    array = array.concat(array1);
    array = array.concat(array2);
    array = array.concat(array4);
    array = array.concat(array5);
    console.log('hello', array);
    // console.log('all not offline',array)
    
    if(array.length == 0){
        const query19 = `update employee_bd set cur_status = 'Offline'`
        await con.query(query19)
    }
    else{
        const query18 = `update employee_bd set cur_status = 'Offline' where user_id not in (${array})`
        await con.query(query18)
    }
    
    const query20 = `select count(*) as count from employee_bd`
    const [totalCount] = await con.query(query20)
    
    // console.log(totalCount[0].count);
    let final_offline_length = totalCount[0].count - array.length
    
    offline_length += final_offline_length
    // console.log('length', offline_length);
    // res.json({allUserData});



    const query16 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id where cur_status = 'Online'`
    const [allUserData] = await con.query(query16)

    const query201 = `select distinct(user_id) from employee_bd where cur_status = 'onLeave'`
    const [OnBreakData2] = await con.query(query201)

    const array22 = [];
    OnBreakData2.forEach(item => {
        array22.push(item.user_id);
    })

    const leave_length = array22.length
     const onLeave_length = leave_length
    sendResponse(res,200,"status updated successfully", {
        allUserData,
        online_length,
        onBreak_length,
        offline_length,
        onLeave_length,
        onWFH_length
    })
    }
    catch(error){
        console.log(error)
        sendResponse(res,500,"error in updating status",error)
    }





}



exports.status = async(req,res) => {

    try{
    const status = req.body.data.c_status;
    // console.log('status is', req.body.data.c_status);

    if(status == 'OnWFH'){
        let query1 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id left join employee_documents ed on eb.user_id = ed.user_id where leave_type = 'wfh' and status = 'approved' and date(leave_date) = curdate();`
        const [requiredData] = await con.query(query1)
        // console.log('data of wfh', requiredData);
        // res.json({requiredData1})
        sendResponse(res,200,"current status data fetched successfully", requiredData)
    }

    else{
        let query2 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id where cur_status = '${status}'`; 
        const [requiredData] = await con.query(query2)   
        // res.json({requiredData2})
        sendResponse(res,200,"current status data fetched successfully", requiredData)

        // console.log('data of other status', requiredData);
    }

    

    }
    catch(error){
        console.log(error);
        sendResponse(res,500,"error in fetching current status data")
    }   
}



exports.search_by_dept = async(req,res) => {

    try{

        // console.log(req.body)
    const dept = req.body.data.dept ? req.body.data.dept : '%%';
    const designation = req.body.data.designation ? req.body.data.designation : '%%';
    const name = req.body.data.name ? req.body.data.name : '';

    

        const query1 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id where (dept like '${dept}') and ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%')) and (designation like '${designation}')`;
    // console.log(query1);
    const [data] = await con.query(query1)

    sendResponse(res,200,"search by dept data fetched successfully", data)

    }
    catch(error){
        sendResponse(res,500,"error in fetching search by dept data", error)
    }
}


exports.show_profile = async(req,res) => {
   try{
     const user_id = req.query.user_id
     console.log('user_id is.........', user_id);

    const query1 = `select eb.user_id, eb.emp_id, eb.fname, eb.lname, eb.is_employee, eb.allowed_wfh, eb.emergency_phone, eb.phone, eb.email, esn.linkedin_username, esn.twitter_username, esn.facebook_username, ed.profile_pic from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id left join employee_social_network esn on eb.user_id = esn.user_id where eb.user_id = ${user_id}`;
    const [profile_data] = await con.query(query1); 

    const duration = `SELECT TIMESTAMPDIFF(YEAR, joining_date  , CURDATE()) AS Years,TIMESTAMPDIFF(MONTH, joining_date , CURDATE()) %12  AS Months,DATEDIFF(CURDATE(), DATE_ADD(joining_date  , INTERVAL TIMESTAMPDIFF(YEAR, joining_date , CURDATE()) YEAR)) AS Days FROM employee_bd WHERE user_id=${user_id}`;


    const [duration_data] = await con.query(duration);

    sendResponse(res,200,"profile data fetched successfully", {profile_data, duration_data});
    }
    catch(error){
        sendResponse(res,500,error)
    }
}

exports.emp_profile = (req,res)=>{
    res.render("./emp-profile");
}



