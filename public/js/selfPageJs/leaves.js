const page_title = document.getElementById('page-title');

page_title.innerText = 'Leaves';

// i_leaves.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_leaves.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');




document.addEventListener("DOMContentLoaded",()=>{
    document.getElementById("add_btn").addEventListener("click",()=>{
        document.getElementById("leave-main-div").classList.toggle("blured");
        document.getElementById("leave-form").style.display = "block"
    })
    document.getElementById("cancel").addEventListener("click",()=>{
                document.getElementById("leave-main-div").classList.toggle("blured");
        document.getElementById("leave-form").style.display = "none"
    })

})