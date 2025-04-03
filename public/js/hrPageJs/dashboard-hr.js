const page_title = document.getElementById('page-title');

page_title.innerText = 'Dashboard';

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')

nav_teams.classList.remove('active-nav-item');

document.addEventListener("DOMContentLoaded", () => {
    for (let i = 1; i < 7; i++) {
        document.getElementById(`schedule_${i}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("scheduleForm").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
        })
    }
    for (let i = 1; i < 7; i++) {
        document.getElementById(`onboard_${i}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("approve-form").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
        })
    }
    document.getElementById("cancel").addEventListener("click",()=>{
        document.getElementById("scheduleForm").style.display = "none";
        document.getElementById("dashboard-main").classList.toggle("blured")
    })
    document.getElementById("cancel_details").addEventListener("click",()=>{
        document.getElementById("approve-form").style.display = "none";
        document.getElementById("dashboard-main").classList.toggle("blured")
    })
})