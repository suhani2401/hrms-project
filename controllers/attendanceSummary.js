const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.attendanceSummary = async(req, res) => {

    try{

        const {userId} = req.params;

        const d = new Date();
        const date = d.getDate();
        const month = d.getMonth()+1;
        const year = d.getFullYear();
        //const month = 3;

        const checkInOutDiffQuery = `SELECT DAY(ECI.checkin_time) AS dayList,ECI.checkin_time AS checkInTime,IFNULL(ECI.checkout_time,"-") AS checkOutTime,
                                    IFNULL(timediff(ECI.checkout_time,ECI.checkin_time),0) as checkInOutDiff from employee_checkin AS ECI 
                                    where ECI.user_id=${userId} AND MONTH(ECI.checkin_time) = ${month} AND YEAR(ECI.checkin_time) = ${year}
                                    order by dayList DESC` 
        
        const [checkInOutDiffResult] = await db.query(checkInOutDiffQuery);
        
        const breakInOutDIffQuery = `SELECT DAY(EBI.breakin_time) AS dayList, CONCAT(sum(hour(timediff(EBI.breakout_time,EBI.breakin_time)))*60 +
                                    sum(minute(timediff(EBI.breakout_time,EBI.breakin_time))) +
                                    sum(second(timediff(EBI.breakout_time,EBI.breakin_time)))*1/60) AS finalSum 
                                    from employee_breakin AS EBI
                                    where EBI.user_id=${userId} AND MONTH(EBI.breakin_time) = ${month} AND YEAR(EBI.breakin_time) = ${year}
                                    group by DAY(EBI.breakin_time)
                                    order by dayList DESC;`

        const [breakInOutDiffResult] = await db.query(breakInOutDIffQuery);
        console.log(breakInOutDiffResult);

        const leaveCountQuery = `SELECT COUNT(*) AS leaveCount FROM employee_leaves 
                                WHERE user_id = ${userId} AND DAY(date) < ${date} AND MONTH(date) = ${month} AND YEAR(date) = ${year} AND status = 'approved'`

        const [leaveCountResult] = await db.query(leaveCountQuery);
        const leaveCount = leaveCountResult[0]?.leaveCount;

        const unpaidLeaveCountQuery = `SELECT COUNT(*) AS unpaidLeaveCount FROM employee_leaves 
                                        WHERE user_id = ${userId} AND DAY(date) < ${date} AND MONTH(date) = ${month} AND YEAR(date) = ${year} AND status = 'approved' AND leave_type = 'UPL';`

        const [unpaidLeaveCountResult] = await db.query(unpaidLeaveCountQuery);
        const unpaidLeaveCount = unpaidLeaveCountResult[0]?.unpaidLeaveCount;

        const isEmployeeOnBreakQuery = `SELECT breakin_time AS breakInTime,IFNULL(breakout_time,true) AS onBreak FROM employee_breakin 
                                        where user_id = ${userId} AND MONTH(breakin_time) = ${month} AND YEAR(breakin_time) = ${year} AND DAY(breakin_time) = ${date}
                                        order by breakin_time DESC
                                        limit 1;`

        const [isEmployeeOnBreakresult] = await db.query(isEmployeeOnBreakQuery);
        let isEmployeeOnBreak = isEmployeeOnBreakresult[0]?.onBreak;
        let breakInTimeOnBreak = isEmployeeOnBreakresult[0]?.breakInTime;

        let checkInOutDiff = [];
        let lateCount = 0;
        let attendanceCount = 0;
        let productivityRatio = 0;
        let totalOfficeHours = 0;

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

            const checkIn = String(checkInOutDiffResult[i].checkInTime)
            const checkInArray = checkIn.split(' ');
            const hour = checkInArray[4].slice(0,2);
            const minute = checkInArray[4].slice(3,5);
            
            if(hour >= 10 && minute > 30){
                lateCount++;
            }
        }

        //console.log(checkInOutDiff);
        //console.log(checkInOutDiffResult);
        const result = []
        let workedMinutes = 0;
        let todayWorkedMinutes = 0;
        for(let i=0; i<Object.keys(checkInOutDiff).length; i++ ){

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


                //total break time
                let minuteDiff;
                let breakTime_ = parseFloat(breakInOutDiffResult[i]?.finalSum);
                let extraTime = 0;
                if(checkInOutDiff[i].checkOutTimestamp != '-'){
                    if(breakTime_ < 60){
                        extraTime = Math.abs(Math.trunc(60 - breakTime_));
                        breakTime_ = 60;
                    }
                }
                else{
                    if(isEmployeeOnBreak == '1'){
                        let onBreakBreakTime = parseFloat(d-breakInTimeOnBreak)/60000;
                        breakTime_ = parseFloat(breakTime_ + onBreakBreakTime);
                    }
                    let checkInTimeCurrentDay = checkInOutDiff[i].checkInTimestamp;
                    todayWorkedMinutes = (parseFloat(d - checkInTimeCurrentDay)/60000)-breakTime_;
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
                let totalBreakMinutes = breakInOutDiffResult[i]?.finalSum;
                //problem is here
                let minuteDiff1 = Math.abs(parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes))
                minuteDiff = Math.abs(parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes) - extraTime);
                console.log("hello",minuteDiff1);
                console.log("kaaa",minuteDiff);
                if(minuteDiff < 0){
                    minuteDiff = 0;
                }
                workedMinutes += minuteDiff;

                if(checkInOutDiff[i].checkOutTimestamp == '-'){
                    minuteDiff = todayWorkedMinutes;
                }
                const oneDayHours = minuteDiff/60;
                const oneDayMinutes =Math.round((oneDayHours - Math.trunc(oneDayHours))*60);

                let workingTime = `${Math.trunc(oneDayHours)} hr ${oneDayMinutes} mins`;

                let data = {
                    day : checkInOutDiff[i].dayList,
                    date : date,
                    entryTime : entryTime,
                    existTime : existTime,
                    breakTime : breakTime,
                    workingTime : workingTime
                }
                result.push(data)
            
        }
        
        console.log(result);
        const workedHours = (workedMinutes+todayWorkedMinutes)/60;
        const minutes =Math.round((workedHours - Math.trunc(workedHours))*60);
        const totalWorkingTime = `${Math.trunc(workedHours)} hr ${minutes} mins`

        totalOfficeHours = (leaveCount+attendanceCount)*9;
        productivityRatio = ((workedHours/totalOfficeHours)*100).toFixed(2);

        if(isNaN(productivityRatio) == true){
            productivityRatio = 0;
        }

        const data = {
            attendance : attendanceCount,
            late : lateCount + ' Days',
            absent : leaveCount + ' Days',
            totalOffice : totalOfficeHours + ' hrs',
            workedHours : totalWorkingTime,
            productivityRatio : productivityRatio + ' %'
        }
        console.log("the data",data);
        sendResponse(res,200,"attendance data fetched");

    }
    catch(err) {
        console.log("err while fetching attendance data api!",err);
        sendResponse(res,500,"err while fetching attendance data api!",err)
    }

}