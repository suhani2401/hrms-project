const page_title = document.getElementById('page-title');

page_title.innerText = 'Teams';

// i_leaves.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_teams.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')





document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click",()=>{
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
    })
    for (let i = 1; i < 6; i++) {
        document.getElementById(`edit-team-${i}`).addEventListener("click", () => {
            document.getElementById("teams-main").classList.toggle("blured")
            document.getElementById("add-team-div").style.display = "block";
        })
        
    }

})

function addMember() {

    const memdiv = document.getElementById("memberDiv");

    console.log(memdiv);

    const newTeam = `   <div id="dynamic-field">
        <input type="text" name="member_emp_id[]" id="member_id" placeholder="Employee ID">
        <input type="text" name="member_name[]" id="member_name" placeholder="Member Name">
        <input type="text" name="role[]" id="role" placeholder="Member Role">
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: white;"></i></button>

        </div> `

    memdiv.insertAdjacentHTML('beforeend', newTeam);
}

function removeField(button){
    const fieldContainer = button.parentElement;
    fieldContainer.remove();
}