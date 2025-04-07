const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*-----------------------------Public Holidays CRUD section---------------------------------*/

//localhost:3000/publicHolidays
exports.holidays = async(req,res)=>{
  const {holiday_name,holiday_date} = req.body;

  console.log(holiday_name,holiday_date);
  console.log("Uploaded file is ",req.file);

  if(!req.file){
    return sendResponse(res,400,"No file uploaded")
  }

  try {
    let sql = `insert into holidays (holiday,date,holiday_image) values ('${holiday_name}','${holiday_date}','${req.file.path}')`
    // console.log(sql);

    let [holidayResult] = await conn.query(sql);
    return sendResponse(res,200,"Holiday Data Inserted Successfully");
  } catch (error) {
    return sendResponse(res,500,"Internal Server Error")
  }
}

// localhost:3000/holidaysAll?page=1
exports.getHolidays = async(req,res)=>{
  try {
    let sqlCnt = `select count(*) as holidayCnt from holidays where is_deleted = false;`;
    let sql = `select id, holiday,DATE_FORMAT(date, '%d/%m/%Y') AS FormattedDate, holiday_image from holidays where is_deleted = false limit 1 offset ?;`

    let[countResult] = await conn.query(sqlCnt)
    let totalHoliday = countResult[0].holidayCnt;

    let page = parseInt(req.query.page) || 1;
    let offset = page - 1 % totalHoliday;

    let [holidayAllResult] = await conn.query(sql,[offset]);
    return sendResponse(res,200,"All public holidays get successfully",{holidayAllResult,totalHoliday})
  } catch (error) {
    return sendResponse(res,500,"Internal Server Error")
  }
}

// localhost:3000/holidaysAll?holidayId=1
exports.updateHolidays = async(req,res)=>{
  const {holidayId}= req.query;
  console.log("Updating Holiday having ID:", holidayId);
  console.log("Form Data Received:", req.body);

  const data = req.body;
  try {
    const sql = `UPDATE holidays SET holiday = ?, date = ? WHERE id = ?`;
  const [updatedHolidayResult] = await conn.query(
    sql,
    [
      data.holiday_name,
      data.holiday_date,
      holidayId,
    ],
  );
  console.log("Updated Holiday result is ",updatedHolidayResult);
  return sendResponse(res,200,"Holiday Updated Successfully")
  } catch (error) {
    return sendResponse(res,500,"Internal Server Error")
  }
}

//localhost:3000/deleteHoliday?holidayId=12
exports.deleteHolidays = async(req,res)=>{
  const {holidayId}= req.query;
  console.log("Updating Holiday having ID:", holidayId);

  try {
    let sql = `update holidays set is_deleted = true where id = ${holidayId}`
    console.log(sql);
    let [deleteHolidayResult] = await conn.query(sql)
    return sendResponse(res,200,"Holiday deleted successfully")
  } catch (error) {
    return sendResponse(res,500,"Internal Server Error")
  }
}

