const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.attendance = async(req, res) => {

    try{

        const {userId} = req.params;

        const d = new Date();
        //let month = d.getMonth()+1;
        const month = 3;

        const checkInOutDiffQuery = `SELECT DAY(ECI.checkin_time) AS dayList,ECI.checkin_time AS checkInTime,timediff(ECI.checkout_time,ECI.checkin_time) as checkInOutDiff from employee_checkin AS ECI 
                                where ECI.user_id=${userId} AND MONTH(ECI.checkin_time) = ${month} order by dayList` 
        
        const [checkInOutDiffResult] = await db.query(checkInOutDiffQuery);

        const breakInOutDIffQuery = `SELECT DAY(EBI.breakin_time) AS dayList, CONCAT(sum(hour(timediff(EBI.breakout_time,EBI.breakin_time)))*60 +
                                    sum(minute(timediff(EBI.breakout_time,EBI.breakin_time))) +
                                    sum(second(timediff(EBI.breakout_time,EBI.breakin_time)))*1/60) AS finalSum 
                                    from employee_breakin AS EBI
                                    where EBI.user_id=${userId} AND MONTH(EBI.breakin_time) = ${month}
                                    group by DAY(EBI.breakin_time)
                                    order by dayList;`

        const [breakInOutDiffResult] = await db.query(breakInOutDIffQuery);

        let checkInOutDiff = [];
        let lateCount = 0;
        let attendanceCount = 0;
        let productivityRatio = 0;

        for(let i=0; i<Object.keys(checkInOutDiffResult).length; i++ ){

            if(checkInOutDiffResult[i].checkInOutDiff !== null){
                let time = checkInOutDiffResult[i].checkInOutDiff;
                let hours = parseInt(time.slice(0,2))*60;
                let minutes = parseInt(time.slice(3,5));
                let seconds = parseFloat(time.slice(6,8))*(1/60).toFixed(2);

                const checkInOutMinutes = hours+minutes+seconds;
                let data = {
                    dayList:checkInOutDiffResult[i].dayList,
                    finalSum:checkInOutMinutes
                };
                checkInOutDiff.push(data);
            }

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

        const result = []
        let workedMinutes = 0;
        for(let i=0; i<Object.keys(checkInOutDiff).length; i++ ){
            if(breakInOutDiffResult[i].dayList == checkInOutDiff[i].dayList){

                let minuteDiff = parseFloat(checkInOutDiff[i].finalSum) - parseFloat(breakInOutDiffResult[i].finalSum) ;
                //console.log(minuteDiff);

                workedMinutes += minuteDiff;

                const oneDayHours = minuteDiff/60;
                const oneDayMinutes =Math.round((oneDayHours - Math.trunc(oneDayHours))*60);

                let data = {
                    day : checkInOutDiff[i].dayList,
                    workingTime : `${Math.trunc(oneDayHours)} hr ${oneDayMinutes} mins`
                }
                result.push(data)
            }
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