const con = require("../config/db");
const {sendResponse} = require("../helper/generalResponse");
// const sendResponse = require("../helper/generalResponse");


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


// exports.WFH = async(req,res) => {
//     try{
//     const query1 =`select * from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id where leave_type = 'wfh' and status = 1 and (select curdate()) BETWEEN start_date AND end_date;`

//     const [data] = await con.query(query1)

//     sendResponse(res,500,"error in rejecting expense")
//     }
//     catch{
        
//     }
// }

exports.hotline2 = async(req, res) => {
    try{

    //online
    const query11 = `select eb.user_id from employee_bd eb left join employee_breakin bb on eb.user_id = bb.user_id left join employee_checkin ec on bb.user_id = ec.user_id where checkout_time is null and breakout_time is not null and date(checkin_time) = (select curdate());`

    const [OnlineData] = await con.query(query11)

    const array1 = [];

     OnlineData.forEach(item => {
            array1.push(item.user_id);
        })

    if(array1.length != 0){
    const query21 = `update employee_bd set cur_status = 'Online' where user_id in (${array1})` 
    await con.query(query21);
    }
    
    
    //On Break
    const query12 = `select eb.user_id from employee_bd eb left join employee_breakin bb on eb.user_id = bb.user_id left join employee_checkin ec on bb.user_id = ec.user_id where checkout_time is null and breakout_time is null and date(checkin_time) = (select curdate());`
    
    const [OnBreakData] = await con.query(query12)

    const array2 = [];
    OnBreakData.forEach(item => {
        array2.push(item.user_id);
    })

    if(array2.length != 0){
    const query22 = `update employee_bd set cur_status = 'OnBreak' where user_id in (${array2})`
    await con.query(query22);
    }


    //On WFH
    // const query13 = `select eb.user_id from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id where leave_type = 'wfh' and status = 1 and (select curdate()) BETWEEN start_date AND end_date;`
    
    // const [OnWFHData] = await con.query(query13)

    // const array3 = [];
    // OnWFHData.forEach(item => {
    //     array3.push(item.user_id);
    // })

    // if(array3.length != 0){
    // const query23 = `update employee_bd set cur_status = 'OnWFH' where user_id in (${array3})`
    // await con.query(query23);
    // }



    //Offline
    const query14 = `select * from employee_bd eb left join employee_checkin ec on eb.user_id = ec.user_id left join employee_leaves el on eb.user_id = el.user_id where (checkout_time is not null and date(checkin_time) = curdate())or (leave_type != 'wfh' and status = 'approved' and date = curdate());`
    
    const [offlineData] = await con.query(query14)

    const array4 = [];
    offlineData.forEach(item => {
        array4.push(item.user_id);
    })

    if(array4.length != 0){
    const query24 = `update employee_bd set cur_status = 'Offline' where user_id in (${array4})`
    await con.query(query24);
    }



    //On Leave
    const query15 = `select eb.user_id from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id where leave_type != 'wfh' and status = 'approved' and date = curdate();`
    
    const [onLeaveData] = await con.query(query15);

    const array5 = [];
    onLeaveData.forEach(item => {
        array5.push(item.user_id);
    })

    if(array5.length != 0){
    const query25 = `update employee_bd set cur_status = 'OnLeave' where user_id in (${array5})`
    await con.query(query25);
    }


    const query16 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id`
    const [allUserData] = await con.query(query16)

    // res.json({allUserData});

    sendResponse(res,200,"status updated successfully", allUserData)
    }
    catch(error){
        sendResponse(res,500,"error in updating status",error)
    }

}




exports.status = async(req,res) => {

    try{
    const status = req.body.name;

    if(status == 'OnWFH'){
        let query1 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_leaves el on eb.user_id = el.user_id left join employee_documents ed on eb.user_id = ed.user_id where leave_type = 'wfh' and status = 'approved' and date = curdate();`
        const [requiredData1] = await con.query(query1)
        // res.json({requiredData1})
        sendResponse(res,200,"current status data fetched successfully", requiredData1)
    }

    else{
        let query2 = `select profile_pic, eb.user_id, fname, lname, dept, designation, cur_status from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id where cur_status = '${status}'`; 
        const [requiredData2] = await con.query(query2)   
        // res.json({requiredData2})
        sendResponse(res,200,"current status data fetched successfully", requiredData2)
    }

    

    }
    catch{
        sendResponse(res,500,"error in fetching current status data")
    }   
}



exports.search_by_dept = async(req,res) => {

    try{
    const dept = req.body.dept ? req.body.dept : '%%';
    const designation = req.body.designation ? req.body.designation : '%%';
    const name = req.body.name ? req.body.dept : '%%';
    

    const query1 = `select user_id, fname, lname, dept, designation, cur_status from employee_bd where (dept = '${dept}') and (fname like '%${name}%' or fname like '%${name}%') and (designation like '${designation}')`
    console.log(query1);
    const [data] = await con.query(query1)

    sendResponse(res,200,"search by dept data fetched successfully", data)

    }
    catch(error){
        sendResponse(res,500,"error in fetching search by dept data", error)
    }
}

// exports.search_by_designation = async(req,res) => {

//     try{
//     const designation = req.body.designation;

//     const query1 = `select user_id, fname, lname, dept, designation, cur_status from employee_bd where dept = '${designation}'`
//     const [data] = await con.query(query1)

//     sendResponse(res,200,"search by designation data fetched successfully", data)

//     }
//     catch(error){
//         sendResponse(res,500,"error in fetching search by designation data", error)
//     }
// }

// exports.search_by_name = async(req,res) => {

//     try{
//     const name = req.body.name;

//     const query1 = `select user_id, fname, lname, dept, designation, cur_status from employee_bd where fname like '%${name}%' or lname like '%${name}'`
//     const [data] = await con.query(query1)

//     sendResponse(res,200,"search by name data fetched successfully", data)

//     }
//     catch(error){
//         sendResponse(res,500,"error in fetching search by name data", error)
//     }
// }
