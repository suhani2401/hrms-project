const current_date = document.querySelector('.current-date');
const current_time = document.querySelector('.current-time');

const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});

const date_to_show = current_date_time.split(',')[0];
current_date.innerText = date_to_show;

//showMsg('checkOut', 'Check out time inserted!');

setInterval(()=>{
    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
    const time_to_show = current_date_time.split(',')[1].toUpperCase();
    current_time.innerText = time_to_show;
}, 1000);

const d = new Date();
const currentTimestamp = d.toLocaleTimeString("en-US",{hour : '2-digit',minute : '2-digit'});
let empBirthday;

document.addEventListener('DOMContentLoaded',async() => {

    const attendanceResult = await generalFetch('/attendance');

    let monthlyRecords = document.querySelector('.monthly-record');

    if(attendanceResult.isEmployeeLateCheckOut == 1){
        checkout_popup();
    }

    const isEmpCheckedOut = attendanceResult?.isEmpCheckOut;
    const isEmpJustCheckIn = attendanceResult?.isEmpJustCheckIn;
    const isEmpOnBreak = attendanceResult?.isEmpOnBreak
    const isLessThanNineHoursWorking = attendanceResult?.isLessThanNineHours;
    empBirthday = attendanceResult?.empBirthday;

    if(isLessThanNineHoursWorking == true){
        const span = document.createElement('span');
        span.textContent = 'Your previous staffing was less than 09:00 hours';
        span.className = 'less-than-nine-hour-working'
        let timingButtonBox = document.querySelector('.today-action');
        timingButtonBox.style.gap = '20px'
        timingButtonBox.appendChild(span);
    }

    if(isEmpJustCheckIn == 1){
        document.querySelector('.btn-check-in').style.background = 'var(--l-green)'
        document.querySelector('.btn-check-in').style.pointerEvents = 'none'
        document.querySelector('.btn-check-out').style.pointerEvents = 'auto'
        document.querySelector('.btn-check-out').style.background = 'var(--d-red)';
        document.querySelector('.btn-break-in').style.background = 'var(--blue)';
        document.querySelector('.btn-break-out').style.background = 'var(--l-blue)';
        document.querySelector('.btn-break-in').style.pointerEvents = 'auto'
        document.querySelector('.btn-break-out').style.pointerEvents = 'none'
    }
    else{
        document.querySelector('.btn-break-in').style.pointerEvents = 'none'
        document.querySelector('.btn-break-in').style.background = 'var(--l-blue)'
        document.querySelector('.btn-break-out').style.background = 'var(--l-blue)'
        document.querySelector('.btn-break-out').style.pointerEvents = 'none'
        document.querySelector('.btn-check-in').style.background = 'var(--green)';
        document.querySelector('.btn-check-in').style.pointerEvents = 'auto'
        document.querySelector('.btn-check-out').style.background = 'var(--red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'none'
    }

    if(isEmpOnBreak == 1){
        document.querySelector('.btn-break-in').style.background = 'var(--l-blue)'
        document.querySelector('.btn-break-in').style.pointerEvents = 'none'
        document.querySelector('.btn-break-out').style.background = 'var(--blue)';
        document.querySelector('.btn-break-out').style.pointerEvents = 'auto'
        document.querySelector('.btn-check-out').style.background = 'var(--red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'none'
    }

    if(isEmpCheckedOut == 1){
        document.querySelector('.btn-check-out').style.background = 'var(--red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'none'
        document.querySelector('.btn-check-in').style.background = 'var(--l-green)';
        document.querySelector('.btn-check-in').style.pointerEvents = 'none';
        document.querySelector('.btn-break-in').style.background = 'var(--l-blue)';
        document.querySelector('.btn-break-in').style.pointerEvents = 'none'
        document.querySelector('.btn-break-out').style.background = 'var(--l-blue)';
        document.querySelector('.btn-break-out').style.pointerEvents = 'none'
    }


    monthlyRecords.innerHTML = `  
                                <span class="box-title">Monthly Record</span>
                                    <div class="top-monthly-record">
                                        <span class="inner-title">Attendance</span>
                                        <span class="inner-title">Late</span>
                                        <span class="inner-title">Absent</span>
                                        <span class="attendance dynamic-data">${attendanceResult.attendance}</span>
                                        <span class="late dynamic-data">${attendanceResult.late}</span>
                                        <span class="absent dynamic-data">${attendanceResult.absent}</span>
                                    </div>
                                    <div class="bottom-monthly-record">
                                        <span class="inner-title">Half Days</span>
                                        <span class="inner-title worked-hours-title">Worked Hours</span>
                                        <span class="half-days dynamic-data">${attendanceResult.halfDays}</span>
                                        <span class="worked-hours dynamic-data">${attendanceResult.workedHours}</span>
                                    </div>
                                `

     

    loadComments()
    loadCurrentEmpAttendace();
    
})

async function loadCurrentEmpAttendace() {

    let currentAttendanceData = await generalFetch('/currentAttendanceData');

    let myAttendance = document.querySelector('.inner-attendance');
    myAttendance.innerHTML = " ";
    let length;
    if(currentAttendanceData == null){
        length = 0;
    }
    else{
        length = Object.keys(currentAttendanceData).length;
    }

    for(let i=0; i<length; i++){

        let activity = `${currentAttendanceData[i].activity}`
        let time = `${currentAttendanceData[i].time}`

        let info = activity + ' ' + time

        let element;
        if(activity == 'Checked-in'){
            element = `<span class="check-in-time white-font">${info}</span>`
        }
        else if(activity == 'Checked-out'){
            element = `<span class="check-out-time white-font">${info}</span>`
        }
        else if(activity == 'Breaked-in'){
            element = `<span class="break-in-time white-font">${info}</span>`

        }
        else{
            element = `<span class="break-out-time white-font">${info}</span>`
        }

        myAttendance.innerHTML += element;

    }
}

async function addComment() {
    
    let comment = document.querySelector('.ip-comment').value;

    if(comment.trim() !== ''){
        
        const result = await getData('/comment/add',comment);
        document.querySelector('.ip-comment').value = " "
        loadComments();
    }

}

async function checkIn() {
    
    let result = await generalFetch(`/check-in`);
    if(result == false){
        showMsg(title=null, 'Something Went Wrong!');
    }

    loadCurrentEmpAttendace();
    document.querySelector('.btn-check-in').style.background = 'var(--l-green)'
    document.querySelector('.btn-check-in').style.pointerEvents = 'none'
    document.querySelector('.btn-check-out').style.pointerEvents = 'auto'
    document.querySelector('.btn-check-out').style.background = 'var(--d-red)';
    document.querySelector('.btn-break-in').style.background = 'var(--blue)';
    document.querySelector('.btn-break-out').style.background = 'var(--l-blue)';
    document.querySelector('.btn-break-in').style.pointerEvents = 'auto'
    document.querySelector('.btn-break-out').style.pointerEvents = 'none'
    console.log("check in time inserted");

    if(empBirthday !== 'No'){
        happyBirthday(empBirthday)
    }
}

async function  checkOut() {

    const data = await is_confirm('Do you want to check-out?')
    if(data == true){
        let result = await generalFetchPost('/check-out');
        if(result == false){
            showMsg(title=null, 'Something Went Wrong!');
        }

        loadCurrentEmpAttendace();
        document.querySelector('.btn-check-out').style.background = 'var(--red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'none'
        document.querySelector('.btn-check-in').style.background = 'var(--l-green)';
        document.querySelector('.btn-check-in').style.pointerEvents = 'none';
        document.querySelector('.btn-break-in').style.background = 'var(--l-blue)';
        document.querySelector('.btn-break-in').style.pointerEvents = 'none'
        document.querySelector('.btn-break-out').style.background = 'var(--l-blue)';
        document.querySelector('.btn-break-out').style.pointerEvents = 'none';
        console.log("check out time inserted");
    }
}

async function breakIn() {

    const data = await is_confirm('Do you want to break-in?')
    if(data == true){
        let result = await generalFetch('/break-in')
        if(result == false){
            showMsg(title=null, 'Something Went Wrong!');
        }

        loadCurrentEmpAttendace();
        document.querySelector('.btn-break-in').style.background = 'var(--l-blue)'
        document.querySelector('.btn-break-in').style.pointerEvents = 'none'
        document.querySelector('.btn-break-out').style.pointerEvents = 'auto'
        document.querySelector('.btn-break-out').style.background = 'var(--blue)';
        document.querySelector('.btn-check-out').style.background = 'var(--red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'none'
        console.log("break in time inserted");
    }
}

async function breakOut() {
    const data = await is_confirm('Do you want to break-out?')
    if(data == true){
        let result = await generalFetch('/break-out')
        if(result == false){
            showMsg(title=null, 'Something Went Wrong!');
        }
        
        loadCurrentEmpAttendace();
        document.querySelector('.btn-break-out').style.background = 'var(--l-blue)'
        document.querySelector('.btn-break-out').style.pointerEvents = 'none'
        document.querySelector('.btn-break-in').style.pointerEvents = 'auto'
        document.querySelector('.btn-break-in').style.background = 'var(--blue)';
        document.querySelector('.btn-check-out').style.background = 'var(--d-red)'
        document.querySelector('.btn-check-out').style.pointerEvents = 'auto'
        console.log("break out time inserted");
    }
}

async function loadComments() {
        const commentsResult = await generalFetch('/comment/view');
        let commentBox = document.querySelector('.show-comment-box');
        commentBox.innerHTML = '';
        for(let i=0; i<Object.keys(commentsResult).length; i++){

            const element = `<span class="comment-txt">${commentsResult[i].comment}</span>`
            commentBox.innerHTML += element;

        }
}
