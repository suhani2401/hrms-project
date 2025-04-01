const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.attendanceSummary = async(req, res) => {

    try{

        const {userId} = req.params;

        const d = new Date();
        let month = d.getMonth()+1;
        //const month = 3;

        const checkInOutDiffQuery = `SELECT DAY(ECI.checkin_time) AS dayList,ECI.checkin_time AS checkInTime,IFNULL(ECI.checkout_time,"-") AS checkOutTime,
                                    IFNULL(timediff(ECI.checkout_time,ECI.checkin_time),0) as checkInOutDiff from employee_checkin AS ECI 
                                    where ECI.user_id=${userId} AND MONTH(ECI.checkin_time) = ${month} order by dayList DESC` 
        
        const [checkInOutDiffResult] = await db.query(checkInOutDiffQuery);

        console.log("result 1:",checkInOutDiffResult);
        const breakInOutDIffQuery = `SELECT DAY(EBI.breakin_time) AS dayList, CONCAT(sum(hour(timediff(EBI.breakout_time,EBI.breakin_time)))*60 +
                                    sum(minute(timediff(EBI.breakout_time,EBI.breakin_time))) +
                                    sum(second(timediff(EBI.breakout_time,EBI.breakin_time)))*1/60) AS finalSum 
                                    from employee_breakin AS EBI
                                    where EBI.user_id=${userId} AND MONTH(EBI.breakin_time) = ${month}
                                    group by DAY(EBI.breakin_time)
                                    order by dayList DESC;`

        const [breakInOutDiffResult] = await db.query(breakInOutDIffQuery);
        console.log("result 2:",breakInOutDiffResult);

        let checkInOutDiff = [];
        let lateCount = 0;
        let attendanceCount = 0;
        let productivityRatio = 0;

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
                let breakTime_ = parseFloat(breakInOutDiffResult[i]?.finalSum);
                let extraTime = 0;
                if(checkInOutDiff[i].checkOutTimestamp != '-'){
                    if(breakTime_ < 60){
                        extraTime = Math.trunc(60 - breakTime_);
                        breakTime_ = 60;
                    }
                }    
                
                let breakTime;
                if(breakTime_ >= 1){
                    const breakTimeHour = breakTime_/60;
                    const breakTimeMinute = Math.round((breakTimeHour - Math.trunc(breakTimeHour))*60);

                    let formattedBreakHour = breakTimeHour.toFixed(0);
                    let formattedBreakMinute = breakTimeMinute;

                    if(formattedBreakMinute < 10) {
                        formattedBreakMinute = '0' + formattedBreakMinute
                    }

                    if(formattedBreakHour < 10 ){
                        formattedBreakHour = '0'+ formattedBreakHour;
                    }
                    breakTime = `${formattedBreakHour}:${formattedBreakMinute}`
                }
                else{
                    breakTime = '00:00'
                }
                

                //total working hours
                let totalBreakMinutes = breakInOutDiffResult[i]?.finalSum;
                let minuteDiff;
                if(totalBreakMinutes != undefined){
                    minuteDiff = Math.abs(parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes) - extraTime);
                }
                else{
                    totalBreakMinutes = 0;
                    minuteDiff = Math.abs(parseFloat(checkInOutDiff[i].finalSum) - parseFloat(totalBreakMinutes));
                }
                workedMinutes += minuteDiff;

                const oneDayHours = minuteDiff/60;
                const oneDayMinutes =Math.round((oneDayHours - Math.trunc(oneDayHours))*60);

                let workingTime;
                if(oneDayHours == 0 && oneDayMinutes == 0){
                    workingTime = '-';
                }
                else{
                    workingTime = `${oneDayHours.toFixed(0)} hr ${oneDayMinutes} mins`
                }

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
        const workedHours = workedMinutes/60;
        const minutes =Math.round((workedHours - Math.trunc(workedHours))*60);


        const workingTime = `${workedHours.toFixed(0)} hr ${minutes} mins`

        console.log("total working time:",workingTime);
        console.log("late count",lateCount);
        console.log("attendance count",attendanceCount);

        sendResponse(res,200,"attendance data fetched");

    }
    catch(err) {
        console.log("err while fetching attendance data api!",err);
        sendResponse(res,500,"err while fetching attendance data api!",err)
    }

}