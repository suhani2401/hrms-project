const page_title = document.getElementById('page-title');

page_title.innerText = 'Employee Profile';
nav_hotline.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');

// nav_attendance.classList.remove('active-nav-item');
// nav_hotline.classList.add('active-nav-item');
// nav_dashboard.classList.remove('active-nav-item');
// nav_leaves.classList.remove('active-nav-item');
// nav_expense_claims.classList.remove('active-nav-item');

document.addEventListener('DOMContentLoaded',async()=>{

    // const data = await generalFetch("/show_profile");
    // console.log(data);
    // generateBasic(data.basic_info[0]);
    // generateCompanyRelation(data.company_relations[0],data.work_duration[0])
    // generateContactInfo(data.contact_info[0])
    // generateDocuments(data.document[0])
    // socialNetwork(data.social_network[0])
    
})