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





// document.addEventListener("DOMContentLoaded", () => {
    getTeams();
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
    })

    document.getElementById("create-team").addEventListener("click", async() => {
        let formdata = new FormData(document.getElementById("team-add-form"));
        document.getElementById("team-add-form").reset();
        const result =await generalFetchPost("/hr/newTeam", formdata);
        document.getElementById("teams-main").classList.toggle("blured")
        document.getElementById("add-team-div").style.display = "none";
        await getTeams();
        console.log(result);
        
        if(result.statusCode == 200){
            showMsg("","Team created")
        }else{
            showMsg("",result.data.error)
            

        }
    });

// });

async function getTeams() {
    // console.log("here");

    let teamdata = await generalFetch("/hr/teams");
    createHTMLofTeams(teamdata);

    document.querySelectorAll('.team-card > .img-container > img, .team-card > .details > p').forEach(card => {
        card.addEventListener('click', function () {
            if (card.outerHTML.startsWith('<p>')) {


                showTeamInfo(card.parentNode.parentNode);
            }
            else {
                showTeamInfo(card.parentNode.parentNode);
            }
        });
    });
}

function createHTMLofTeams(teamdata) {
    console.log(teamdata);

    let rowhtml = ``;
    if (teamdata === null) {
        rowhtml += `<h1>No Teams to Display</h1>`
        document.getElementById("list-of-teams").innerHTML = rowhtml;
    } else {
        teamdata.forEach(team => {

            rowhtml += ` <div class="team-card">
                        <div class="img-container">
                            <img src="/assets/logo.svg" alt="">
                        </div>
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
                if(await is_confirm("Are you sure You want to delete team ?")){
                    let data = await generalFetchPost('/hr/endTeam', formdata);
                    if(data.statusCode !== 500){
                        showMsg("","Team Deleted successfully...")
                    }else{
                        showMsg("","Error in team edit...")
                    }
                    await getTeams();
                }else{
                    await getTeams();
                }
            })
        })
        teamdata.forEach((team) => {
            document.getElementById(`edit-team-${team.team_id}`).addEventListener("click", async () => {
                let data = await getData('/hr/getTeamData', team.team_id);
                console.log(data.data.lead_details[0].team_id);
    
                document.getElementById("teams-main").classList.toggle("blured")
                document.getElementById("edit-team-div").style.display = "block";
    
    
                let html = ``
                html += ` <h2>Edit Team</h2>`
                data.data.lead_details.forEach(lead_details => {
    
                    html += ` <form id="team-edit-form">
               <div class="formdiv">
               <input type="text" name="team_id" value="${data.data.lead_details[0].team_id}" hidden >
                   <input type="text" name="emp_id"  placeholder="Leader Id" value="${lead_details.emp_id}">
        
                         <input type="text" name="name"  placeholder="Leader Name" value="${lead_details.name}">
                         <input type="text" name="team_name"  placeholder="Team Name" value="${lead_details.team_name}">
                    <button type="button" class="add-button" onclick="addMembers()"><i
                    class="fa-solid fa-plus" ></i></button>
                    </div>`
                })
    
                html += `   <div id="memdiv" class="formdiv">`
                data.data.teamData.forEach(team_mem => {
                    html += `
                   <div id="dynamic-field">
                        <input type="text" name="member_emp_id[]"  placeholder="Employee ID" value="${team_mem.emp_id}">
                       <input type="text" name="member_name[]" placeholder="Member Name" value="${team_mem.name}" >
                        <input type="text" name="role[]"  placeholder="Member Role" value="${team_mem.role}">
                       
                                        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: white;"></i></button>
                                         <button type="button" class="add-button" onclick="addMembers()"><i
                                class="fa-solid fa-plus"></i></button>
    
                </div>`
    
    
                })
                html += `
        </div>
          </form>
        <div class="btns"> 
            <button type="button" class="create-team" id="editTeam_${data.data.lead_details[0].team_id}">Edit</button>
             <button type="button" class="cancel" id="cancel-${data.data.lead_details[0].team_id}">Cancel</button>
        </div>`
    
                document.getElementById("edit-team-div").innerHTML = html;
    
    
                document.getElementById(`cancel-${data.data.lead_details[0].team_id}`).addEventListener("click", () => {
                    document.getElementById("teams-main").classList.toggle("blured")
                    document.getElementById("edit-team-div").style.display = "none";
                })
                document.getElementById(`editTeam_${data.data.lead_details[0].team_id}`).addEventListener("click",async()=>{
                    let formdata = new FormData(document.getElementById("team-edit-form"));
                    document.getElementById("team-edit-form").reset();
    
                    // formdata.append("team_id",data.data.lead_details[0].team_id)
                   // console.log(formdata,data.data.lead_details[0].team_id);
                    let data = await generalFetchPost('/hr/editTeam',formdata)
                    if(data.statusCode !== 500){
                        showMsg("","Team edited successfully...")
                    }else{
                        showMsg("","Error in team edit...")
                    }
                    document.getElementById("teams-main").classList.toggle("blured")
                    document.getElementById("edit-team-div").style.display = "none";
                    await getTeams(); 
                    
                })
            })
        })
    }
    

    //        

    //             <!-- <div class="formdiv">
    //                 <label for="member">Members:</label>
    //                 <input type="text" name="members" id="members" placeholder="No Of Members">
    //             </div> -->


    //             

   
}


async function showTeamInfo(team) {
    // console.log(team);

    const team_info = team.querySelectorAll('.details > p');

    // console.log('team_info', team_info);

    const team_name = team_info[0].innerHTML.split(': ')[1];
    const lead_name = team_info[2].innerHTML.split(': ')[1];
    console.log(team_name);

    const team_data = await getData('/hr/fetch_team_member', team_name)
    console.log("team_data", team_data);




    // console.log(lead_name);

    const div_team_info = document.createElement('div');
    div_team_info.style.display = 'grid';
    div_team_info.style.gridTemplateColumns = 'repeat(2, auto)';
    div_team_info.style.backgroundColor = 'white';
    div_team_info.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_team_info.style.padding = '22px';
    div_team_info.style.borderRadius = '20px';
    div_team_info.style.position = 'fixed';
    div_team_info.style.top = '50%';
    div_team_info.style.left = '50%';
    div_team_info.style.transform = 'translate(-50%, -50%)';
    div_team_info.style.alignItems = 'center';
    div_team_info.style.gap = '15px';
    div_team_info.style.width = 'fit_content';
    div_team_info.style.zIndex = '100';
    div_team_info.classList.add('div-team-info');

    const lbl_team_name = document.createElement('span');
    lbl_team_name.innerText = 'Team Name: ';
    lbl_team_name.style.color = 'var(--l-black)';

    const span_team_name = document.createElement('span');
    span_team_name.innerText = team_name;

    const lbl_lead_name = document.createElement('span');
    lbl_lead_name.innerText = 'Team Lead: ';
    lbl_lead_name.style.color = 'var(--l-black)';

    const span_lead_name = document.createElement('span');
    span_lead_name.innerText = lead_name;

    div_team_info.appendChild(lbl_team_name);
    div_team_info.appendChild(span_team_name);
    div_team_info.appendChild(lbl_lead_name);
    div_team_info.appendChild(span_lead_name);

    const res_arr = team_data.data;

    const div_member_table = document.createElement('div');
    div_member_table.style.display = 'grid';
    div_member_table.style.gridTemplateColumns = 'repeat(3, auto)';
    div_member_table.style.borderRadius = '20px';
    div_member_table.style.alignItems = 'center';
    div_member_table.style.width = '100%';
    div_member_table.style.gridColumn = '1/span 2';
    div_member_table.style.maxHeight = '300px';
    div_member_table.style.overflow = 'auto';
    div_member_table.style.borderBottom = '1px solid var(--l-blue)';
    div_member_table.style.borderRadius = '15px';
    // div_member_table.style.backgroundColor = 'var(--blue)';
    // div_member_table.style.gap = '1px';

    const lbl_emp_id = document.createElement('span');
    lbl_emp_id.innerText = `Employee Id`;
    lbl_emp_id.style.color = 'white';
    lbl_emp_id.style.padding = '10px';
    lbl_emp_id.style.backgroundColor = 'var(--blue)';
    lbl_emp_id.style.textAlign = 'center';
    lbl_emp_id.style.borderRadius = '15px 0 0 0';
    lbl_emp_id.style.position = 'sticky';
    lbl_emp_id.style.top = '0';
    lbl_emp_id.style.width = '1fr';
    lbl_emp_id.style.borderRight = '1px solid white';

    const lbl_emp_name = document.createElement('span');
    lbl_emp_name.innerText = `Employee Name`;
    lbl_emp_name.style.color = 'white';
    lbl_emp_name.style.padding = '10px';
    lbl_emp_name.style.backgroundColor = 'var(--blue)';
    lbl_emp_name.style.textAlign = 'center';
    lbl_emp_name.style.position = 'sticky';
    lbl_emp_name.style.top = '0';
    lbl_emp_name.style.width = '1fr';
    lbl_emp_name.style.borderRight = '1px solid white';

    const lbl_emp_role = document.createElement('span');
    lbl_emp_role.innerText = `Employee Role`;
    lbl_emp_role.style.color = 'white';
    lbl_emp_role.style.padding = '10px';
    lbl_emp_role.style.backgroundColor = 'var(--blue)';
    lbl_emp_role.style.textAlign = 'center';
    lbl_emp_role.style.borderRadius = '0 15px 0 0';
    lbl_emp_role.style.position = 'sticky';
    lbl_emp_role.style.top = '0';
    lbl_emp_role.style.width = '1fr';

    div_member_table.appendChild(lbl_emp_id);
    div_member_table.appendChild(lbl_emp_name);
    div_member_table.appendChild(lbl_emp_role);

    let last_row_emp_id;
    let last_row_emp_role;

    for (const member of res_arr) {
        const emp_id = document.createElement('span');
        emp_id.style.padding = '10px';
        emp_id.style.border = '1px solid var(--l-blue)';
        emp_id.style.textAlign = 'center';
        // emp_id.style.backgroundColor = 'white';
        emp_id.innerText = member.emp_id.trim() || '-';
        last_row_emp_id = emp_id;


        const emp_name = document.createElement('span');
        emp_name.style.padding = '10px';
        emp_name.style.border = '1px solid var(--l-blue)';
        emp_name.style.textAlign = 'center';
        // emp_name.style.backgroundColor = 'white';
        emp_name.innerText = member.name || '-';


        const emp_role = document.createElement('span');
        emp_role.style.padding = '10px';
        emp_role.style.border = '1px solid var(--l-blue)';
        emp_role.style.textAlign = 'center';
        // emp_role.style.backgroundColor = 'white';
        emp_role.innerText = member.role || '-';
        last_row_emp_role = emp_role;


        div_member_table.appendChild(emp_id);

        div_member_table.appendChild(emp_name);

        div_member_table.appendChild(emp_role);
    }

    last_row_emp_id.style.borderRadius = '0 0 0 15px';
    last_row_emp_role.style.borderRadius = '0 0 15px 0';

    document.querySelectorAll(`.div-team-info`).forEach(elem => {
        document.body.removeChild(elem);
    });

    div_team_info.appendChild(div_member_table);

    const icon_close = document.createElement('span');
    icon_close.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    icon_close.style.position = 'absolute';
    icon_close.style.top = '4px';
    icon_close.style.cursor = 'pointer';
    icon_close.style.right = '10px';
    icon_close.style.fontSize = '2em';
    icon_close.style.color = 'var(--blue)';

    icon_close.addEventListener('click', function () {
        document.body.removeChild(div_team_info);

        document.querySelectorAll('body > *:not(.div-team-info)').forEach(elem => {
            elem.style.filter = 'blur(0)';
            elem.style.pointerEvents = 'initial';
            elem.style.userSelect = 'initial';
        });
    });

    div_team_info.appendChild(icon_close);
    document.body.appendChild(div_team_info);

    document.querySelectorAll('body > *:not(.div-team-info)').forEach(elem => {
        elem.style.filter = 'blur(3px)';
        elem.style.pointerEvents = 'none';
        elem.style.userSelect = 'none';
    });

}

function removeField(button) {
    const fieldContainer = button.parentElement;
    fieldContainer.remove();
}
function addMember() {

    const memdiv = document.getElementById("memberDiv");

    console.log(memdiv);

    const newTeam = `<div id="dynamic-field">
        <input type="text" name="member_emp_id[]"  placeholder="Employee ID">
        <input type="text" name="member_name[]"  placeholder="Member Name">
        <input type="text" name="role[]" placeholder="Member Role">
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: white;"></i></button>
        </div> `

    memdiv.insertAdjacentHTML('beforeend', newTeam);
}
function addMembers() {

    const memdiv = document.getElementById("memdiv");

    console.log(memdiv);

    const newTeam = `<div id="dynamic-field">
        <input type="text" name="member_emp_id[]"  placeholder="Employee ID">
        <input type="text" name="member_name[]"  placeholder="Member Name">
        <input type="text" name="role[]" placeholder="Member Role">
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: white;"></i></button>
        <button type="button" class="add-button" onclick="addMembers()"><i
                                class="fa-solid fa-plus"></i></button>
        </div> `

    memdiv.insertAdjacentHTML('beforeend', newTeam);
}

/*-----------------------------------Team Search By teamName-------------------------------------*/
document.getElementById('searchbox').addEventListener('input', async (e) => {
    let str = '';
    str += e.target.value;
    console.log(str);

    const formData = new FormData();
    formData.append('teamName', str)
    // console.log("Formdata val",formData);

    let searchByTeamName = await generalFetchPost('/hr/search_by_teamName', formData);
    console.log("Search is", searchByTeamName);

    let rowhtml = ``;
    if (searchByTeamName.message == 'No Record Found') {
        rowhtml += `<h1>No Teams to Display</h1>`
        document.getElementById("list-of-teams").innerHTML = rowhtml;
    } else {
        searchByTeamName.data.forEach(team => {

            rowhtml += ` <div class="team-card">
                        <div class="img-container">
                            <img src="/assets/logo.svg" alt="">
                        </div>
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
        searchByTeamName.data.forEach(team => {
            document.getElementById(`delete-team-${team.team_id}`).addEventListener("click", async () => {
                let formdata = new FormData();
                formdata.append("team_id", team.team_id)
                await generalFetchPost('/hr/endTeam', formdata);
                await getTeams();
            })
        })
    }
})

