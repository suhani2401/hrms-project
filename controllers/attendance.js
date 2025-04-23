const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.attendance = async(req, res) => {

    try{

        const userId = req.userId;
        const currentDateQuery = `SELECT CURRENT_TIMESTAMP() AS todayDate`
        const [currentDateResult] = await db.query(currentDateQuery);
        
        const currentTimestamp = currentDateResult[0].todayDate;

        //check-in time and check-out time difference in time
        const checkInOutDiffQuery = `SELECT DAY(checkin_time) AS dayList,checkin_time AS checkInTime,IFNULL(checkout_time,"-") AS checkOutTime,
                                    IFNULL(timediff(checkout_time,checkin_time),0) as checkInOutDiff from employee_checkin AS ECI 
                                    where user_id=${userId} AND MONTH(checkin_time) = MONTH(CURDATE()) AND YEAR(checkin_time) = YEAR(CURDATE())
                                    order by dayList DESC` 
        
        const [checkInOutDiffResult] = await db.query(checkInOutDiffQuery);

        //break-in time and break-out time difference in minute day vise 
        const breakInOutDIffQuery = `SELECT DAY(breakin_time) AS dayList, CONCAT(sum(hour(timediff(breakout_time,breakin_time)))*60 +
                                    sum(minute(timediff(breakout_time,breakin_time))) +
                                    sum(second(timediff(breakout_time,breakin_time)))*1/60) AS finalSum 
                                    from employee_breakin AS EBI
                                    where user_id=${userId} AND MONTH(breakin_time) = MONTH(CURDATE()) AND YEAR(breakin_time) = YEAR(CURDATE())
                                    group by DAY(breakin_time)
                                    order by dayList DESC;`

        const [breakInOutDiffResult] = await db.query(breakInOutDIffQuery);

        //full day leave count
        const leaveCountQuery = `SELECT COUNT(*) AS leaveCount FROM employee_leaves 
                                WHERE user_id = ${userId} AND DAY(leave_date) < DAY(CURDATE()) AND MONTH(leave_date) = MONTH(CURDATE()) AND YEAR(leave_date) = YEAR(CURDATE()) AND status = 'approved' AND is_half = 0`

        const [leaveCountResult] = await db.query(leaveCountQuery);
        const leaveCount = leaveCountResult[0].leaveCount;

        //half day leave count 
        const halfDayLeaveCountQuery = `SELECT COUNT(*) AS halfLeaveCount FROM employee_leaves 
                                WHERE user_id = ${userId} AND DAY(leave_date) < DAY(CURDATE()) AND MONTH(leave_date) = MONTH(CURDATE()) AND YEAR(leave_date) = YEAR(CURDATE()) AND status = 'approved' AND is_half = 1`

        const [halfDayLeaveCountResult] = await db.query(halfDayLeaveCountQuery);                        
        const halfDayLeaveCount = halfDayLeaveCountResult[0]?.halfLeaveCount;

        //in current time employee is on break or not
        const isEmployeeOnBreakQuery = `SELECT breakin_time AS breakInTime,IFNULL(breakout_time,true) AS onBreak FROM employee_breakin 
                                        where user_id = ${userId} AND DATE(breakin_time) = CURDATE()
                                        order by breakin_time DESC
                                        limit 1;`

        const [isEmployeeOnBreakresult] = await db.query(isEmployeeOnBreakQuery);
        let isEmpOnBreak;
        if(isEmployeeOnBreakresult[0]?.onBreak == '1'){
            isEmpOnBreak = 1;
        }
        else{
            isEmpOnBreak = 0;
        }
        let breakInTimeOnBreak = isEmployeeOnBreakresult[0]?.breakInTime;

        //is emp cheked-in
        const empOnlyCheckInQuery = `SELECT checkin_time AS lastCheckInTime FROM employee_checkin
                                     WHERE user_id = ${userId} AND checkout_time IS NULL
                                     ORDER BY checkin_time
                                     limit 1`;
        const [empOnlyCheckInResult] = await db.query(empOnlyCheckInQuery);

        let isEmpJustCheckIn;
        if(empOnlyCheckInResult.length == 0){
            isEmpJustCheckIn = 0
        }
        else{
            isEmpJustCheckIn = 1
        }

        //is emp checked-out
        const isEmployeeNotCheckedOutQuery = `select checkout_time AS isEmployeeCheckedOut from employee_checkin
                                         where user_id = ${userId} AND DATE(checkin_time) = CURDATE()
                                         order by checkin_time
                                         limit 1;`

        const [isEmployeeCheckedOutResult] = await db.query(isEmployeeNotCheckedOutQuery)
        let isEmpCheckOut = 0;
        if(isEmployeeCheckedOutResult[0]?.isEmployeeCheckedOut == null){
            isEmpCheckOut = 0
        }
        else{
            isEmpCheckOut = 1;
            // const timeDiff = (currentTimestamp - isEmployeeCheckedOutResult[0]?.isEmployeeCheckedOut)/(1000*60*60)
            // console.log("the time diff ",timeDiff);
            // if(timeDiff > 8){
            //     isEmpCheckOut = 0
            // }
            // else{
            //     isEmpCheckOut = 1;
            // }
        }

        //get birthday of user
        const birthdayQuery = `SELECT CONCAT(fname , ' ' , lname) AS fullName FROM employee_bd 
                                where user_id = ${userId} AND MONTH(dob) = MONTH(CURDATE()) AND DAY(dob) = DAY(CURDATE());`
        
        const [birthdayResult] = await db.query(birthdayQuery);
        let empBirthday = 'No'
        if(birthdayResult[0] !== undefined){
            empBirthday = birthdayResult[0].fullName
        }

        //if break in data not available then add break 0 minutes
        let j =0;
        let breakOutData = []
        for(let i=0; i<Object.keys(checkInOutDiffResult).length; i++){
            let data;
            if(checkInOutDiffResult[i].dayList == breakInOutDiffResult[j]?.dayList && breakInOutDiffResult[j].finalSum !== null){
                data = {
                    dayList : breakInOutDiffResult[j]?.dayList,
                    finalSum : breakInOutDiffResult[j].finalSum
                }
                breakOutData.push(data)
                j++;
            }
            else{
                if(breakInOutDiffResult[j]?.finalSum == null){
                    j++;
                }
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

        //check in out diff make in minutes so easy to compare with break in out minutes
        for(let i=0; i<Object.keys(checkInOutDiffResult).length; i++ ){

            if(checkInOutDiffResult[i].checkInOutDiff !== null){
                let time = checkInOutDiffResult[i].checkInOutDiff;

                let checkInOutMinutes;
                if(time != '0'){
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
            }

            attendanceCount++;
        }

        let workedMinutes = 0;
        let todayWorkedMinutes = 0;
        let previousDayWorkedMinutes;
        //let todayTotalWorkedMinutes = 0;
        let checkInOutDiffLength = Object.keys(checkInOutDiff).length;
        for(let i=0; i<checkInOutDiffLength; i++ ){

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
                if(isEmpOnBreak == 1){
                    //if employee on break then it increase real-time breakTime
                    let onBreakBreakTime = parseFloat(currentTimestamp-breakInTimeOnBreak)/60000;
                    breakTime_ = parseFloat(breakTime_ + onBreakBreakTime);
                }
                //measure todayworked minutes for showing real-time
                let checkInTimeCurrentDay = checkInOutDiff[i].checkInTimestamp;
                todayWorkedMinutes = (parseFloat(currentTimestamp - checkInTimeCurrentDay)/60000)-breakTime_;
            }

            //total working hours and min of one day
            let totalBreakMinutes = breakOutData[i]?.finalSum;
            minuteDiff = parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes) - extraTime;
            //if employee worked minutes is negative than make it 0
            if(minuteDiff < 0){
                minuteDiff = 0;
            }
            workedMinutes += minuteDiff;

            //previous day worked minutes
            if(isEmpJustCheckIn == 1){
                if(i == 1){
                    previousDayWorkedMinutes = minuteDiff;
                }
            }
        }
        
        let isLessThanNineHours = false;

        //console.log("previous day worked minutes",previousDayWorkedMinutes);
        if(Math.trunc(previousDayWorkedMinutes/60) >= 9){
            isLessThanNineHours = false;  
        }
        else{

            if(previousDayWorkedMinutes == undefined){
                isLessThanNineHours = false;
            }
            else{
                isLessThanNineHours = true;
            }
        }

        // let todayLessThanNineHours = false;
        // if(Math.trunc(todayTotalWorkedMinutes/60) >= 9){
        //     todayLessThanNineHours = false;  
        // }
        // else{
        //     todayLessThanNineHours = true;
        // }
        
        // if(todayLessThanNineHours == false){
            
        // }

        const workedHours = (workedMinutes+todayWorkedMinutes)/60;
        const minutes =Math.round((workedHours - Math.trunc(workedHours))*60);
        const workingTime = `${Math.trunc(workedHours)} hr ${minutes} mins`

        let isEmployeeLateCheckOut = 0;

        if(todayWorkedMinutes/60 > 16){
            isEmployeeLateCheckOut = 1;
        }
        
        const data = {
            attendance : attendanceCount + ' Days',
            late : lateCount + ' Days',
            absent : leaveCount + ' Days',
            halfDays : halfDayLeaveCount + ' Days',
            workedHours : workingTime,
            isEmployeeLateCheckOut : isEmployeeLateCheckOut,
            isEmpCheckOut : isEmpCheckOut,
            isEmpJustCheckIn : isEmpJustCheckIn,
            isEmpOnBreak : isEmpOnBreak,
            isLessThanNineHours : isLessThanNineHours,
            empBirthday : empBirthday
        }

        //console.log("the data",data);
        sendResponse(res,200,"attendance data fetched",data);

    }
    catch(err) {
        console.log("err while fetching attendance data api!",err);
        sendResponse(res,500,"err while fetching attendance data api!",err)
    }

}