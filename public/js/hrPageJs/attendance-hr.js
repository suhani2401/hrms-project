const page_title = document.getElementById('page-title');

page_title.innerText = 'Attendance';

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.remove('active-nav-item');
nav_attendance.classList.add('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_teams.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')


document.addEventListener("DOMContentLoaded", async() => {
    for (let i = 1; i < 5; i++) {
        document.getElementById(`edit-btn-${i}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("editForm").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
        })
    }
    document.getElementById("cancel").addEventListener("click",()=>{
        document.getElementById("editForm").style.display = "none";
        document.getElementById("dashboard-main").classList.toggle("blured")
    })
    await getList();
})


async function getList() {
    let data = await generalFetch("/getAttendance");
    console.log(data);
    generateListHtml(data)
    
}

function generateListHtml(data){
    let html = ``;
    if(data.length == 0){
        html += `<h1>No data found</h1>`
    }else{
        html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;

    data.checkInResult.forEach(checkedIn => {
        html += `
        <span class="employee emp-id pre">${checkedIn.emp_id}</span>
        <span class="employee emp-name pre">${checkedIn.fname}</span>
        <span class="employee emp-date pre">${checkedIn.checkin_time.substring(0,10)}</span>
        <span class="employee emp-time pre">${checkedIn.checkin_time.substring(11,19)} </span>
        `
    });
    console.log(data.forgetCheckin);
    
    data.forgetCheckin.forEach(checkedout => {
        if(checkedout==undefined){

        }else{
            html += `
            <span class="employee emp-id abs">${checkedout.emp_id}</span>
            <span class="employee emp-name abs">${checkedout.fname}</span>
            <span class="employee emp-date abs">${checkedout.checkout_time.substring(0,10)}</span>
            <span class="employee emp-time abs">${checkedout.checkout_time.substring(11,19)} </span>
            `
        }
    });

    data.leave_arr.forEach(absent => {
        if(absent==undefined){

        }else{
            html += `
            <span class="employee emp-id leave">${absent.emp_id}</span>
            <span class="employee emp-name leave">${absent.fname}</span>
            <span class="employee emp-date leave">${absent.checkout_time.substring(0,10)}</span>
            <span class="employee emp-time leave">${absent.checkout_time.substring(11,19)} </span>
            `
        }
    });


    document.getElementById("emp-list-attendance").innerHTML = html
    }
  
}