const page_title = document.getElementById('page-title');

page_title.innerText = 'Resignation';

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.remove('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_teams.classList.remove('active-nav-item');
nav_resignation.classList.add('active-nav-item')

getList();
async function getList() {
    console.log("here");
    
    const data = await generalFetch("/hr/resign-listing");
    console.log(data);
    generateHtmlList(data)

}


function generateHtmlList(data) {
    let html = ``;
    if(data.length == 0){
        html += `<h1>No Requests for Resigntaion</h1>`
    }else{
        html += `        <span class="header left-top">
                Employee id
            </span>
            <span class="header">
                Employee name
            </span>
            <span class="header">
                Contact
            </span>
            <span class="header">
                Email
            </span>
            <span class="header">
                Reason
            </span>
            <span class="header right-top">
                Action
            </span>`
    }


    data.forEach(resignation => {
        html += `
            <span class="employee   employee-id">${resignation.user_id}</span>
            <span class="employee  employee-name">${resignation.employee_name}</span>
            <span class="employee  employee-contact">${resignation.contact}</span>
            <span class="employee  employee-email">${resignation.email}</span>
            <span class="employee  employee-reason">${resignation.reason}</span>
            <span class="employee  employee-action">
                <i id="accept_${resignation.id}" class="fa-solid fa-check accept"></i>
                <i id="reject_${resignation.id}" class="fa-solid fa-xmark reject"></i>
            </span>`
    });

    document.getElementById("list-applicant").innerHTML = html;


    data.forEach(resignation => {
        document.getElementById(`accept_${resignation.id}`).addEventListener("click", async () => {
            const data = await getData('/hr/resign-approve', { id: resignation.id, email: resignation.email, user_id: resignation.user_id });
            await getList();
        })
        document.getElementById(`reject_${resignation.id}`).addEventListener("click", async () => {
            const data = await getData('/hr/resign-reject', { id: resignation.id, email: resignation.email, user_id: resignation.user_id });
            await getList();    
        })
    })
}






