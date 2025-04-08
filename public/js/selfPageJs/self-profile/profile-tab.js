const basic_info = document.querySelector('.basic-info');
const company_relations = document.querySelector('.company-relations');
const contact_info = document.querySelector('.contact-info');
const documents = document.querySelector('.documents');
const social_network = document.querySelector('.social-network');
const tab_basic_info =  document.getElementById('tab-basic-info');
const tab_company_relations =  document.getElementById('tab-company-relations');
const tab_contact_info =  document.getElementById('tab-contact-info');
const tab_documents =  document.getElementById('tab-documents');
const tab_social_network =  document.getElementById('tab-social-network');

activateTab(tab_basic_info);


function activateTab(tab){
    if(tab == tab_basic_info){
        basic_info.style.display = 'flex';
        company_relations.style.display = 'none';
        contact_info.style.display = 'none';
        documents.style.display = 'none';
        social_network.style.display = 'none';

        tab_basic_info.classList.add('active');
        tab_company_relations.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');

     
    }
    else if(tab == tab_company_relations){
        company_relations.style.display = 'flex';
        contact_info.style.display = 'none';
        documents.style.display = 'none';
        basic_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_company_relations.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if(tab == tab_contact_info){
        contact_info.style.display = 'flex';
        company_relations.style.display = 'none';
        documents.style.display = 'none';
        basic_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_contact_info.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if(tab == tab_documents){
        documents.style.display = 'flex';
        company_relations.style.display = 'none';
        basic_info.style.display = 'none';
        contact_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_documents.classList.add ('active');
        tab_contact_info.classList.remove('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else{
        social_network.style.display = 'flex';
        company_relations.style.display = 'none';
        contact_info.style.display = 'none';
        basic_info.style.display = 'none';
        documents.style.display = 'none';

        tab_social_network.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
    }
}

tab_basic_info.addEventListener('click', function(){
    activateTab(tab_basic_info);
});

tab_company_relations.addEventListener('click', function(){
    activateTab(tab_company_relations);
});

tab_contact_info.addEventListener('click', function(){
    activateTab(tab_contact_info);
});

tab_documents.addEventListener('click', function(){
    activateTab(tab_documents);
});

tab_social_network.addEventListener('click', function(){
    activateTab(tab_social_network);
});



// document.addEventListener('DOMContentLoaded',()=>{
 
// })

document.addEventListener('DOMContentLoaded',async()=>{
    const data = await generalFetch("/fetchProfileData");
    console.log(data.company_relations[0]);
    generateBasic(data.basic_info[0],data.document[0]);
    generateCompanyRelation(data.company_relations[0],data.work_duration[0])
    generateContactInfo(data.contact_info[0])
    generateDocuments(data.document[0])
    socialNetwork(data.social_network[0])
    
})

function generateBasic(data,photo){
    console.log(photo);
    
    let rowhtml = ``
    rowhtml += ` <div class="div-left">
        <img id="profile_pic" alt="Profile" src="/assets/user_icon.png"
         />
        <span class="span-edit-profile"><i class="fa-solid fa-pencil"></i> Edit Profile</span>
        <span class="btn-resign" id="resign">Apply for Resignation</span>
    </div>

    <div class="div-right">
        <div class="div-inner-block">
            <span class="title">Full Name: </span>
            <span class="value span-full-name">${data.fname} ${data.lname}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Employee ID: </span>
            <span class="value span-emp-id">${data.emp_id}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Email: </span>
            <span class="value span-email">${data.email}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Gender: </span>
            <span class="value span-gender">${data.gender}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Date of Birth: </span>
            <span class="value span-dob">${data.FormattedDOB}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Marital Status: </span>
            <span class="value span-marital-status">${data.marital_status}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Status: </span>
            <span class="value span-status status-active"><i class="fa-solid fa-check"></i>${data.is_employee == 1 ? "Active" : "Inactive"}</span>
        </div>

        <div class="div-inner-block">
            <span class="title">Allowed WFH: </span>
            <span class="value span-allowed-wfh">${data.allowed_wfh}</span>
        </div>

    </div>
`

document.getElementById("basic-info").innerHTML = rowhtml;

document.querySelector('.span-edit-profile').addEventListener('click', function(){
    window.location.href = './edit-profile';
    
});
if(photo.profile_pic){
    document.getElementById("profile_pic").setAttribute("src",photo.profile_pic.substring(6))
}   

document.getElementById("resign").addEventListener("click",async()=>{
   const data  = await generalFetch('/getInfoResignation');
   console.log(data);
   
    document.getElementById("emp_id").value = data[0].emp_id;
    document.getElementById("emp_name").value = data[0].fname;
    document.getElementById("contact").value = data[0].phone;
    document.getElementById("email").value = data[0].email;
    // document.getElementById("emp_id").value = data[0].emp_id;
    document.getElementById("user-profile").classList.toggle("blured");
    document.getElementById("resignation-form").style.display = "block";
    
})
document.getElementById("cancel").addEventListener("click",()=>{
    document.getElementById("user-profile").classList.toggle("blured");
    document.getElementById("resignation-form").style.display = "none";
    
})
}

function generateCompanyRelation(data,duration){
    let html = ``;
    html += `
      
    <div class="div-inner-block">
        <span class="title">Department: </span>
        <span class="value span-development">${data.dept}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Designation: </span>
        <span class="value span-designation">${data.designation}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Batch: </span>
        <span class="value span-batch">${data.batch}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Reports To: </span>
        <span class="value span-reports-to">${data.team_leader_name}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Joining Date: </span>
        <span class="value span-joining-date">${data.FormattedJoiningDate}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Probation End Date: </span>
        <span class="value span-probation-end-date">${data.ProbationEndDate}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Work Duration: </span>
        <span class="value span-probation-end-date">${duration.Years} Years ${duration.Months} months, ${duration.Days} days ago</span>
    </div>
    `

    document.getElementById("company-relations").innerHTML = html;
}

function generateContactInfo(data){
    let html = ``;
    html += `
      <div class="div-inner-block">
        <span class="title">Mobile Phone: </span>
        <span class="value span-mobile">${data.phone}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Emergency Contact Number: </span>
        <span class="value span-emergency-contact">${data.emergency_phone}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Emergency Contact Person: </span>
        <span class="value span-emergency-person">${data.emergency_contact_person}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Current Address: </span>
        <span class="value span-reports-cur-addr">${data.address}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Permanent Address: </span>
        <span class="value span-probation-perm-addr">${data.address}</span>
    </div>
    
    `

    document.getElementById("contact-info").innerHTML = html;
}

function generateDocuments(data){
    let html = ``;
    html+= `  
    <div class="div-inner-block">
        <span class="title">Driving License Number: </span>
        <span class="value span-driving-license-number">${data.driving_license_number}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">PAN Number: </span>
        <span class="value span-pan-number">${data.pan_number}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Aadhar Number/SSN: </span>
        <span class="value span-aadhar-number">${data.aadhar_number}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Voter ID Number: </span>
        <span class="value span-voter-id-number">${data.voterid_number}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Driving License: </span>
        <span class="value span-driving-license link">${data.driving_license_file}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">PAN ID: </span>
        <span class="value span-pan-id link">${data.pan_file}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Aadhar ID: </span>
        <span class="value span-aadhar-id link">${data.aadhar_file}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Voter ID: </span>
        <span class="value span-voter-id link">${data.voter_id_file}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">School Leaving Certificate: </span>
        <span class="value span-school-leaving-certi link">${data.school_leaving_file}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Marksheet: </span>
        <span class="value span-marksheet link">${data.marksheet_file}</span>
    </div>
    `

    document.getElementById("documents").innerHTML = html
}

function socialNetwork(data){
let html = ``
html+= ` <div class="div-inner-block">
        <span class="title">Slack: </span>
        <span class="value span-slack">${data.slack_username}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Facebook: </span>
        <span class="value span-facebook">${data.facebook_username}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Twitter: </span>
        <span class="value span-twitter">${data.twitter_username}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">LinkedIn: </span>
        <span class="value span-linked-in">${data.linkedin_username}</span>
    </div>
    `
    document.getElementById('social-network').innerHTML = html
}





document.getElementById('submit').addEventListener("click",async()=>{
    let formdata = new FormData(document.getElementById("resignation"));
    await generalFetchPost('/resign',formdata);
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "none";
        
})