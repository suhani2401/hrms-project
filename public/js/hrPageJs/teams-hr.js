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
    getTeams();
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
    })
    // for (let i = 1; i < 6; i++) {
    //     document.getElementById(`edit-team-${i}`).addEventListener("click", () => {
    //         document.getElementById("teams-main").classList.toggle("blured")
    //         document.getElementById("add-team-div").style.display = "block";
    //     })

    // }

    document.getElementById("create-team").addEventListener("click", () => {
        getTeams();
        let formdata = new FormData(document.getElementById("team-add-form"));
        generalFetchPost("/hr/newTeam", formdata);
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
    })

    async function getTeams() {
        console.log("here");
        
        let teamdata = await generalFetch("/hr/teams");
        createHTMLofTeams(teamdata)
    }
    // console.log(teamdata);




function createHTMLofTeams(teamdata) {
    console.log("here");

    let rowhtml = ``;

    teamdata.forEach(team => {

        rowhtml += ` <div class="team-card">
                    <img src="/assets/vk.jpeg" alt="">
                    <div class="details">
                        <p>Team Name : ${team.team_name}</p>
                        <p>Created At : ${team.start_date}</p>
                        <p>Lead Name : ${team.name}</p>
                        <p>Members : ${team.no_of_members}</p>
                        <div class="btns">
                            <button class="edit-team" id="edit-team-${team.team_id}">Edit</button>
                            <button class="delete-team" id="delete-team-${team.team_id}">Delete</button>
                        </div>
                    </div>
                </div>`
    });

    document.getElementById("list-of-teams").innerHTML = rowhtml;


    teamdata.forEach(team => {
        document.getElementById(`delete-team-${team.team_id}`).addEventListener("click", async () => {
            let formdata = new FormData();
            formdata.append("team_id", team.team_id)
            await generalFetchPost('/hr/endTeam', formdata);
            await getTeams();
        })
    })

}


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

function removeField(button) {
    const fieldContainer = button.parentElement;
    fieldContainer.remove();
}


})  