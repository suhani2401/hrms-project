const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*-----------------------------Public Holidays CRUD section---------------------------------*/

//localhost:3000/publicHolidays
exports.holidays = async (req, res) => {
  console.log("hellooo");
  const { holiday_name, holiday_date } = req.body;
  console.log(req.body);

  // console.log("inside controller  ....................");
  // console.log(holiday_name, holiday_date);
  // console.log("Uploaded file is ", req.file);
  // console.log('holiday',req.body);

  // console.log(holiday_name, holiday_date);
  // console.log("Uploaded file is ", req.file);

  if (!req.file) {
    return sendResponse(res, 400, "No file uploaded");
  }

  try {
    let sql = `insert into holidays (holiday,date,holiday_image) values ('${holiday_name}','${holiday_date}','${req.file.path}')`;
    // console.log(sql);


    let [holidayResult] = await conn.query(sql);
    return sendResponse(
      res,
      200,
      "Holiday Data Inserted Successfully",
      holidayResult
    );
  } catch (error) {
    console.log(error);
    return sendResponse(res, 500, "Failed to insert holiday", error);
  }
};

// localhost:3000/holidaysAll?page=1
exports.getHolidays = async (req, res) => {
  try {
    let sqlCnt = `select count(*) as holidayCnt from holidays where is_deleted = false;`;
    let sql = `select id, holiday,DATE_FORMAT(date, '%d/%m/%Y') AS FormattedDate, holiday_image from holidays where is_deleted = false limit 1 offset ?;`;

    let [countResult] = await conn.query(sqlCnt);
    let totalHoliday = countResult[0].holidayCnt;
    let page = parseInt(req.query.page) || 1;
    let offset = page - (1 % totalHoliday);

    let [holidayAllResult] = await conn.query(sql, [offset]);

    console.log(holidayAllResult);
    let formattedDate = convertDateFormat(holidayAllResult[0].FormattedDate); 
    return sendResponse(res, 200, "All public holidays get successfully", {
      holidayAllResult,
      formattedDate,
      totalHoliday,
    });
  } catch (error) {
    return sendResponse(res, 500, "Failed To Load Holiday", error);
  }
};

// localhost:3000/holidaysAll?holidayId=1
exports.updateHolidays = async (req, res) => {
  const { holidayId } = req.query;
  console.log("Updating Holiday having ID:", holidayId);
  console.log("Form Data Received:", req.body);

  const data = req.body;
  try {
    const sql = `UPDATE holidays SET holiday = ?, date = ? WHERE id = ?`;
    const [updatedHolidayResult] = await conn.query(sql, [
      data.holiday_name,
      data.holiday_date,
      holidayId,
    ]);
    console.log("Updated Holiday result is ", updatedHolidayResult);
    return sendResponse(res, 200, "Holiday Updated Successfully");
  } catch (error) {
    return sendResponse(res, 500, "Failed To Update Holiday", error);
  }
};

//localhost:3000/deleteHoliday?holidayId=12
exports.deleteHolidays = async (req, res) => {
  const { holidayId } = req.query;
  console.log("Updating Holiday having ID:", holidayId);

  try {
    let sql = `update holidays set is_deleted = true where id = ${holidayId}`;
    console.log(sql);
    let [deleteHolidayResult] = await conn.query(sql);
    return sendResponse(res, 200, "Holiday deleted successfully");
  } catch (error) {
    return sendResponse(res, 500, "Failed To Delete Holiday", error);
  }
};


exports.viewHolidays = async (req,res) => {
  try{
  const query1 = `select id, holiday,DATE_FORMAT(date, '%d/%m/%Y') AS FormattedDate, holiday_image from holidays where is_deleted = false`
  const [holidayResult]= await conn.query(query1)

  sendResponse(res,200,"holidays fetched successfully",holidayResult)
  }
  catch(error){
    console.log(error);
    sendResponse(res,500,"error in fetching holiday data",error);

  }
  
}

function convertDateFormat(date) {
  const temp_arr = date.split("/");

  const dd = temp_arr[0];
  const mm = temp_arr[1];
  const yyyy = temp_arr[2];

  let nth;

  if (dd > 3 && dd < 21) {
    nth = `${parseInt(dd)}th`;
  } else if (dd.slice(-1) == 1) {
    nth = `${parseInt(dd)}st`;
  } else if (dd.slice(-1) == 2) {
    nth = `${parseInt(dd)}nd`;
  } else if (dd.slice(-1) == 3) {
    nth = `${parseInt(dd)}rd`;
  } else {
    nth = `${parseInt(dd)}th`;
  }

  let month;

  switch (mm) {
    case "01":
      month = "January";
      break;
    case "02":
      month = "February";
      break;
    case "03":
      month = "March";
      break;
    case "04":
      month = "April";
      break;
    case "05":
      month = "May";
      break;
    case "06":
      month = "June";
      break;
    case "07":
      month = "July";
      break;
    case "08":
      month = "August";
      break;
    case "09":
      month = "September";
      break;
    case "10":
      month = "October";
      break;
    case "11":
      month = "November";
      break;
    case "12":
      month = "December";
  }

  return `${nth} ${month}, ${yyyy}`;
}
