const page_title = document.getElementById('page-title');

page_title.innerText = 'Expense Claims';

// i_expense_claims.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');

nav_expense_claims.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("dashboard-main").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("dashboard-main").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "none   ";
    })
    let fileInput = document.getElementById("bill");
    // console.log(fileInput);

    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];
        console.log(file);

        const reader = new FileReader();

        reader.readAsDataURL(file);
        reader.onload = function (e) {
            document.getElementById('bill-label').innerHTML = '<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;';
            document.getElementById("filename").innerHTML = `${file.name} uploaded`;
        };
    });



    document.getElementById("submit").addEventListener("click",()=>{
        let formdata = new FormData(document.getElementById("expenses-claim-form"));
        console.log(formdata);
        
        if(generalFetchPost('/submitExpense',formdata)){
            document.getElementById("dashboard-main").classList.toggle('blured');
            document.getElementById("expenses-claim-div").style.display = "none";
        }
    })
})