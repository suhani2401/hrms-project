const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.attendanceSummary = async(req, res) => {

    try{

        //const userId = parseInt(req.cookies.user_id);
        const userId = req.userId;
        console.log("user id",userId);
        const { dateDuration } = req.body.data;

        const currentDateQuery = `SELECT CURRENT_TIMESTAMP() AS todayDate`
        const [currentDateResult] = await db.query(currentDateQuery);
        
        const currentTimestamp = currentDateResult[0].todayDate;

         const datearray = dateDuration.split(" ");
         console.log(datearray);

         const startDate = datearray[0];
         const endDate = datearray[2];

        
        // const startDate = dateDuration.slice(6,10) +'-'+ dateDuration.slice(3,5) +'-'+ dateDuration.slice(0,2);
        // const endDate = parseInt(dateDuration.slice(19,23))+1 +'-'+ dateDuration.slice(16,18) +'-'+ dateDuration.slice(13,15)
        // const month = 3;

        console.log("dateduration", dateDuration);

        console.log("startdate", startDate);
        console.log("enddate", endDate);

        //check-in time and check-out time difference in time
        const checkInOutDiffQuery = `SELECT DAY(checkin_time) AS dayList,checkin_time AS checkInTime,user_id,IFNULL(checkout_time,"-") AS checkOutTime,
                                    IFNULL(timediff(checkout_time,checkin_time),0) as checkInOutDiff from employee_checkin AS ECI 
                                    where user_id=${userId} AND checkin_time BETWEEN '${startDate}' AND '${endDate}'
                                    order by checkin_time DESC;` 
        
        const [checkInOutDiffResult] = await db.query(checkInOutDiffQuery);
        
        //break-in time and break-out time difference in minute day vise 
        const breakInOutDIffQuery = `SELECT DAY(breakin_time) AS dayList,CONCAT(sum(hour(timediff(breakout_time,breakin_time)))*60 +
                                    sum(minute(timediff(breakout_time,breakin_time))) +
                                    sum(second(timediff(breakout_time,breakin_time)))*1/60) AS finalSum 
                                    from employee_breakin AS EBI
                                    where user_id= ${userId} AND breakin_time BETWEEN '${startDate}' AND '${endDate}'
                                    group by DAY(breakin_time),MONTH(breakin_time)
                                    order by MONTH(breakin_time) DESC,DAY(breakin_time) DESC`

        const [breakInOutDiffResult] = await db.query(breakInOutDIffQuery);
        //leave count till current date for current month
        const leaveCountQuery = `SELECT COUNT(*) AS leaveCount FROM employee_leaves 
                                WHERE user_id = ${userId} AND leave_date BETWEEN '${startDate}' AND '${endDate}' AND status = 'approved' AND is_half = 0`

        const [leaveCountResult] = await db.query(leaveCountQuery);
        const leaveCount = leaveCountResult[0]?.leaveCount;

        //half day leave count 
        const halfDayLeaveCountQuery = `SELECT COUNT(*) AS halfLeaveCount FROM employee_leaves 
                                WHERE user_id = ${userId} AND leave_date BETWEEN '${startDate}' AND '${endDate}' AND status = 'approved' AND is_half = 1`

        const [halfDayLeaveCountResult] = await db.query(halfDayLeaveCountQuery);                        
        const halfDayLeaveCount = halfDayLeaveCountResult[0]?.halfLeaveCount;

        //unpaid leave count for total office hours 
        const unpaidLeaveCountQuery = `SELECT COUNT(*) AS unpaidLeaveCount FROM employee_leaves 
                                        WHERE user_id = ${userId} AND leave_date BETWEEN '${startDate}' AND '${endDate}' AND status = 'approved' AND leave_type = 'UPL';`

        const [unpaidLeaveCountResult] = await db.query(unpaidLeaveCountQuery);
        const unpaidLeaveCount = unpaidLeaveCountResult[0]?.unpaidLeaveCount;

        //in current time employee is on break or not
        const isEmployeeOnBreakQuery = `SELECT breakin_time AS breakInTime,IFNULL(breakout_time,true) AS onBreak FROM employee_breakin 
                                        where user_id = ${userId} AND DATE(breakin_time) = CURDATE()
                                        order by breakin_time DESC
                                        limit 1;`

        const [isEmployeeOnBreakresult] = await db.query(isEmployeeOnBreakQuery);
        let isEmployeeOnBreak = isEmployeeOnBreakresult[0]?.onBreak;
        let breakInTimeOnBreak = isEmployeeOnBreakresult[0]?.breakInTime;

        //if break in data not available then add break 0 minutes
        let j =0;
        let breakOutData = []
        for(let i=0; i<Object.keys(checkInOutDiffResult).length; i++){
            let data;

            /*match day of check in/out diff with break in/out data make suitable data break in out to compare with check in/out diff
            also if emp only break in then the diff is null so it goes into else also day not match means 
            there is no entry of break in out then it also goes in else*/
            if(checkInOutDiffResult[i].dayList == breakInOutDiffResult[j]?.dayList && breakInOutDiffResult[j].finalSum !== null){
                data = {
                    dayList : breakInOutDiffResult[j]?.dayList,
                    finalSum : breakInOutDiffResult[j].finalSum
                }
                breakOutData.push(data)
                j++;
            }
            else{
                data = {
                    dayList : checkInOutDiffResult[i].dayList,
                    finalSum : parseFloat(0.000)
                }
                breakOutData.push(data)
            }

        }

        let checkInOutDiff = [];
        let lateCount = 0;
        let attendanceCount = 0;
        let productivityRatio = 0;
        let totalOfficeHours = 0;

        //converting check-in ,check-out diff into minutes
        for(let i=0; i<Object.keys(checkInOutDiffResult).length; i++ ){

            let time = checkInOutDiffResult[i].checkInOutDiff;
                
            let checkInOutMinutes;
            if(time != 0){
                let hours = parseInt(time.slice(0,2))*60;
                let minutes = parseInt(time.slice(3,5));
                let seconds = parseFloat(time.slice(6,8))*(1/60).toFixed(2);

                checkInOutMinutes = hours+minutes+seconds;
            }
            else{
                checkInOutMinutes = 0;
            }
                
            let data = {
                dayList:checkInOutDiffResult[i].dayList,
                checkInTimestamp : checkInOutDiffResult[i].checkInTime,
                checkOutTimestamp : checkInOutDiffResult[i].checkOutTime,
                finalSum:checkInOutMinutes
            };
            checkInOutDiff.push(data);

            attendanceCount++;
        }

        //employee summary data
        const result = []
        let workedMinutes = 0;
        let todayWorkedMinutes = 0;
        for(let i=0; i<Object.keys(checkInOutDiff).length; i++ ){

            //late count of employee
            const checkIn = String(checkInOutDiff[i].checkInTimestamp)
            const checkInArray = checkIn.split(' ');
            const hours = checkInArray[4].slice(0,2);
            const minute = checkInArray[4].slice(3,5);
            
            if(hours >= 10 ){
                if(hours == 10){
                    if(minute > 30){
                        lateCount++;
                    }
                }
                else{
                    lateCount++;
                }
            }

            //date 
            const date_ = new Date(checkInOutDiff[i].checkInTimestamp);
            let formattedDay = date_.getDate();
            let formattedMonth = date_.getMonth()+1;

            if(formattedDay < 10){
                formattedDay = '0' + formattedDay;
            }
            if(formattedMonth < 10){
                formattedMonth = '0' + formattedMonth;
            }
                
            const date = `${formattedDay}-${formattedMonth}-${date_.getFullYear()}`;

            //check in time 
            const entryTime_ = date_.toLocaleTimeString();

            let entryHour = entryTime_.split(':')[0];
            if(entryHour < 10){
                entryHour = '0' + entryHour;
            }
            let entryMinutes = entryTime_.split(':')[1];
            let entryMeridiem = entryTime_.slice(entryTime_.length-2);
            const entryTime = `${entryHour}:${entryMinutes} ${entryMeridiem}`;

            //check out time 
            let existTime;
            if(checkInOutDiff[i].checkOutTimestamp == '-'){
                existTime = '-';
            }
            else{
                const existTime_ = new Date(checkInOutDiff[i].checkOutTimestamp).toLocaleTimeString();
                let existHour = existTime_.split(':')[0];
                if(existHour < 10){
                    existHour = '0' + existHour;
                }
                let existMinutes = existTime_.split(':')[1];
   
                let existMeridiem = existTime_.slice(existTime_.length-2);
                existTime = `${existHour}:${existMinutes} ${existMeridiem}`;
            }


            //total break time day vise
            let minuteDiff;
            let breakTime_ = parseFloat(breakOutData[i]?.finalSum);
            let extraTime = 0;
            if(checkInOutDiff[i].checkOutTimestamp != '-'){
                //after check-out if break-time less than 60 it make it 60 min
                if(breakTime_ < 60){
                    extraTime = Math.trunc(60 - breakTime_);
                    breakTime_ = 60;
                }
            }
            else{
                //if employee did not checked-out
                if(isEmployeeOnBreak == '1'){
                    //if employee on break then it increase real-time breakTime
                    let onBreakBreakTime = parseFloat(currentTimestamp-breakInTimeOnBreak)/60000;
                    breakTime_ = parseFloat(breakTime_ + onBreakBreakTime);
                }
                //measure todayworked minutes for showing real-time
                let checkInTimeCurrentDay = checkInOutDiff[i].checkInTimestamp;
                todayWorkedMinutes = (parseFloat(currentTimestamp - checkInTimeCurrentDay)/60000)-breakTime_;
            }
                
            let breakTime;
            const breakTimeHour = breakTime_/60;
            const breakTimeMinute = Math.round((breakTimeHour - Math.trunc(breakTimeHour))*60);

            let formattedBreakHour = Math.trunc(breakTimeHour);
            let formattedBreakMinute = breakTimeMinute;

            if(formattedBreakMinute < 10) {
                formattedBreakMinute = '0' + formattedBreakMinute
            }

            if(formattedBreakHour < 10 ){
                formattedBreakHour = '0'+ formattedBreakHour;
            }
            breakTime = `${formattedBreakHour}:${formattedBreakMinute}`
                

            //total working hours and min of one day
            let totalBreakMinutes = breakOutData[i]?.finalSum;
            minuteDiff = parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes) - extraTime
            //if employee worked minutes is negative than make it 0
            if(minuteDiff < 0){
                minuteDiff = 0;
            }
            workedMinutes += minuteDiff;

            //if employee did not check-out then minuteDiff is todayworked hours
            if(checkInOutDiff[i].checkOutTimestamp == '-'){
                minuteDiff = todayWorkedMinutes;
            }
            const oneDayHours = minuteDiff/60;
            const oneDayMinutes =Math.round((oneDayHours - Math.trunc(oneDayHours))*60);

            let workingTime = `${Math.trunc(oneDayHours)} hr ${oneDayMinutes} mins`;

            //employee summary data day vise
            let data = {
                day : checkInOutDiff[i].dayList,
                date : date,
                entryTime : entryTime,
                exitTime : existTime,
                breakTime : breakTime,
                workingTime : workingTime
            }
            result.push(data)
            
        }
        const workedHours = (workedMinutes+todayWorkedMinutes)/60;
        const minutes =Math.round((workedHours - Math.trunc(workedHours))*60);
        const totalWorkingTime = `${Math.trunc(workedHours)} hr ${minutes} mins`

        totalOfficeHours = (unpaidLeaveCount+attendanceCount)*9;
        productivityRatio = ((workedHours/totalOfficeHours)*100).toFixed(2);

        if(isNaN(productivityRatio) == true){
            productivityRatio = 0;
        }

        const data = {
            attendance : attendanceCount,
            late : lateCount + ' Days',
            absent : leaveCount + ' Days',
            halfDays : halfDayLeaveCount + ' Days',
            totalOffice : totalOfficeHours + ' hrs',
            workedHours : totalWorkingTime,
            productivityRatio : productivityRatio + ' %'
        }

        console.log("summary data by filter",data);
        
        const totalPages = Math.ceil(result.length / 5);
        const { currentPage } = req.body.data || 1;

        const startIndex = (currentPage - 1) * 5;
        const endIndex = (currentPage * 5)

        const totalEntries = result.length;

        const currentData = result.slice(startIndex, endIndex)
        console.log("current data", currentData);

        sendResponse(res, 200, "attendance data fetched", { data, currentData, totalPages ,totalEntries });

    }
    catch(err) {
        console.log("err while fetching attendance data api!",err);
        sendResponse(res,500,"err while fetching attendance data api!",err)
    }

}