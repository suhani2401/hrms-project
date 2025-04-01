document.addEventListener("DOMContentLoaded", () => {
    for (let i = 1; i < 7; i++) {
        document.getElementById(`schedule_${i}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("scheduleForm").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
        })
    }
    document.getElementById("cancel").addEventListener("click",()=>{
        document.getElementById("scheduleForm").style.display = "none";
        document.getElementById("dashboard-main").classList.toggle("blured")
    })
})