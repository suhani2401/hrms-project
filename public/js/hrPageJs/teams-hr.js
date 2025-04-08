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

    document.getElementById("create-team").addEventListener("click", () => {
        getTeams();
        let formdata = new FormData(document.getElementById("team-add-form"));
        const res = generalFetchPost("/hr/newTeam", formdata);
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
    });   
    
});

async function getTeams() {
    // console.log("here");
    
    let teamdata = await generalFetch("/hr/teams");
    createHTMLofTeams(teamdata);

    document.querySelectorAll('.team-card > img, .team-card > .details > p').forEach(card=>{
        card.addEventListener('click', function(){
            if(card.outerHTML.startsWith('<p>')){
                showTeamInfo(card.parentNode.parentNode);
            }
            else{
                showTeamInfo(card.parentElement);
            }
        });
    });
}

function createHTMLofTeams(teamdata) {
    console.log(teamdata);

    let rowhtml = ``;
    if(teamdata.length === 0){
        rowhtml+= `<h1>No Teams to Display</h1>`
        document.getElementById("list-of-teams").innerHTML = rowhtml;
    }else{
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




}

function showTeamInfo(team){
    console.log(team);

    // const div_team_info = document.createElement('div');
    // div_team_info.style.display = 'grid';
    // div_team_info.style.gridTemplateColumns = 'repeat(2, auto)';
    // div_team_info.style.backgroundColor = 'white';
    // div_team_info.style.boxShadow = '0 0 3px 3px var(--shadow)';
    // div_team_info.style.padding = '22px';
    // div_team_info.style.borderRadius = '20px';
    // div_team_info.style.position = 'fixed';
    // div_team_info.style.top = '50%';
    // div_team_info.style.left = '50%';
    // div_team_info.style.transform = 'translate(-50%, -50%)';
    // div_team_info.style.alignItems = 'center';
    // div_team_info.style.gap = '15px';
    // div_team_info.style.width = '350px';
    // div_team_info.style.zIndex = '100';
    // div_team_info.style.float = 'right';
    // div_team_info.classList.add('div-team-info');

    // for (const key in obj) {
    //     // console.log(key, obj[key]);

    //     const key_elem = document.createElement('span');
    //     key_elem.innerText = key + ':';
    //     key_elem.style.color = 'var(--l-black)';

        
    //     const val = document.createElement('span');
    //     val.innerText = obj[key];

    //     // if(key == 'Status'){
    //     //     if(obj[key] == 'Pending')
    //     // }
        
    //     div_team_info.appendChild(key_elem);
    //     div_team_info.appendChild(val);
    // }

    // document.querySelectorAll(`.div-team-info`).forEach(elem=>{
    //     document.body.removeChild(elem);
    // });

    // document.body.appendChild(div_team_info);

}

function removeField(button) {
    const fieldContainer = button.parentElement;
    fieldContainer.remove();
}
function addMember() {

    const memdiv = document.getElementById("memberDiv");

    console.log(memdiv);

    const newTeam = `<div id="dynamic-field">
        <input type="text" name="member_emp_id[]" id="member_id" placeholder="Employee ID">
        <input type="text" name="member_name[]" id="member_name" placeholder="Member Name">
        <input type="text" name="role[]" id="role" placeholder="Member Role">
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: white;"></i></button>
        </div> `

    memdiv.insertAdjacentHTML('beforeend', newTeam);
}