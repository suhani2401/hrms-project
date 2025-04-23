
const basic_info = document.querySelector('.basic-info');
const company_relations = document.querySelector('.company-relations');
const contact_info = document.querySelector('.contact-info');
const documents = document.querySelector('.documents');
const social_network = document.querySelector('.social-network');
const tab_basic_info = document.getElementById('tab-basic-info');
const tab_company_relations = document.getElementById('tab-company-relations');
const tab_contact_info = document.getElementById('tab-contact-info');
const tab_documents = document.getElementById('tab-documents');
const tab_social_network = document.getElementById('tab-social-network');

activateTab(tab_basic_info);


function activateTab(tab) {
    if (tab == tab_basic_info) {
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
    else if (tab == tab_company_relations) {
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
    else if (tab == tab_contact_info) {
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
    else if (tab == tab_documents) {
        documents.style.display = 'flex';
        company_relations.style.display = 'none';
        basic_info.style.display = 'none';
        contact_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_documents.classList.add('active');
        tab_contact_info.classList.remove('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else {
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

tab_basic_info.addEventListener('click', function () {
    activateTab(tab_basic_info);
});

tab_company_relations.addEventListener('click', function () {
    activateTab(tab_company_relations);
});

tab_contact_info.addEventListener('click', function () {
    activateTab(tab_contact_info);
});

tab_documents.addEventListener('click', function () {
    activateTab(tab_documents);
});

tab_social_network.addEventListener('click', function () {
    activateTab(tab_social_network);
});




async function  selfPage() {
    
    const data = await generalFetch("/fetchProfileData");
    console.log(data.company_relations[0]);
    generateBasic(data.basic_info[0], data.document[0]);
    generateCompanyRelation(data.company_relations[0], data.work_duration[0])
    generateContactInfo(data.contact_info[0])
    generateDocuments(data.document[0])
    socialNetwork(data.social_network[0])
}
document.addEventListener('DOMContentLoaded', () => {
    selfPage();
})

async function generateBasic(data, photo) {
    console.log(photo);

    let rowhtml = ``
    rowhtml += ` <div class="div-left">
        <img id="profile_pic" alt="Profile" src="/assets/user_icon.png"
         />
        <span class="span-edit-profile"><i class="fa-solid fa-pencil"></i> Edit Profile</span>
        <button class="btn-resign" id="resign">Apply for Resignation</button>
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
            <span class="value span-allowed-wfh">${data.allowed_wfh == 0 ? 'No' : 'Yes'}</span>
        </div>

    </div>
`

    document.getElementById("basic-info").innerHTML = rowhtml;
    let result = await generalFetch("/resignationApplied");
    console.log(result[0]);
    if(result[0]!= undefined){

        if (result[0].is_applied == 1) {
            console.log("here");
    
            document.getElementById("resign").disabled = true;
            document.getElementById("resign").style.cursor = "not-allowed";
            document.getElementById("resign").style.backgroundColor = "#FD8181";
    
    
        } else {
            console.log("hello");
            document.getElementById("resign").disabled = false;
    
        }
    }

    document.querySelector('.span-edit-profile').addEventListener('click', function () {
        window.location.href = './edit-profile';

    });


    if (photo.profile_pic != '-' && photo.profile_pic != null) {
        document.getElementById("profile_pic").setAttribute("src", photo.profile_pic.substring(6))
    }
    else {
        document.getElementById("profile_pic").style.backgroundColor = 'white';
    }

    document.getElementById("resign").addEventListener("click", async () => {
        const data = await generalFetch('/getInfoResignation');
        console.log(data);

        document.getElementById("emp_id").value = data[0].emp_id;
        document.getElementById("emp_name").value = data[0].fname + ' ' + data[0].lname;
        document.getElementById("contact").value = data[0].phone;
        document.getElementById("email").value = data[0].email;
        // document.getElementById("emp_id").value = data[0].emp_id;
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "none";

    })
}
// document.addEventListener('DOMContentLoaded',async()=>{

// if(data[0].)


// })
function generateCompanyRelation(data, duration) {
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
        <span class="value span-reports-to">${data.team_leader_name == null ? '-' : data.team_leader_name}</span>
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
        <span class="value span-probation-end-date">${duration.Years} Years, ${duration.Months} months, ${duration.Days} days ago</span>
    </div>
    `

    document.getElementById("company-relations").innerHTML = html;
}

function generateContactInfo(data) {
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
        <span class="value span-emergency-person">${data.emergency_contact_person || '-'}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Current Address: </span>
        <span class="value span-reports-cur-addr">${data.address}</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Permanent Address: </span>
        <span class="value span-probation-perm-addr">${data.permanent_address}</span>
    </div>
    
    `

    document.getElementById("contact-info").innerHTML = html;
}

function generateDocuments(data) {
    let html = ``;
    html += `  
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
        <span class="value span-driving-license link"  id="dl-span">        <div id="dl_link">  <a  class="link" id="dl_pdf">View PDF</a></div>
</span>
    </div>

    <div class="div-inner-block">
        <span class="title">PAN ID: </span>
        <span class="value span-pan-id link"  id="pan-span">          <div id="pan_link">  <a  class="link" id="pan_pdf">View PDF</a></div>
</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Aadhar ID: </span>
        <span class="value span-aadhar-id link" id="aadhar-span">        <div id="aadhar_link">  <a  class="link" id="aadhar_pdf">View PDF</a></div>
</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Voter ID: </span>
        <span class="value span-voter-id link"  id="voter-span">        <div id="voter_link">  <a  class="link" id="voter_pdf">View PDF</a></div>
</span>
    </div>

    <div class="div-inner-block">
        <span class="title">School Leaving Certificate: </span>
        <span class="value span-school-leaving-certi link"  id="leaving-span">        <div id="leaving_link">  <a  class="link" id="leaving_pdf">View PDF</a></div>
</span>
    </div>

    <div class="div-inner-block">
        <span class="title">Marksheet: </span>
        <span class="value span-marksheet link" id="marksheet-span">         <div id="marksheet_link">  <a  class="link" id="marksheet_pdf">View PDF</a></div>
</span>
    </div>
    `

    document.getElementById("documents").innerHTML = html


    if (data.marksheet_file === "-" || !data.marksheet_file) {
        document.getElementById("marksheet_link").style.display = "none";
        document.getElementById("marksheet-span").innerHTML = "-";
        document.getElementById("marksheet-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("marksheet_pdf").addEventListener("click", () => {
            window.open(data.marksheet_file.substring(6));
            return false;
        })
    }


    if (data.driving_license_file === "-" || !data.driving_license_file) {
        document.getElementById("dl_link").style.display = "none";
        document.getElementById("dl-span").innerHTML = "-";
        document.getElementById("dl-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("dl_pdf").addEventListener("click", () => {
            window.open(data.driving_license_file.substring(6));
            return false;
        })
    }


    if (data.pan_file === "-" || !data.pan_file) {
        document.getElementById("pan_link").style.display = "none";
        document.getElementById("pan-span").innerHTML = "-";
        document.getElementById("pan-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("pan_pdf").addEventListener("click", () => {
            window.open(data.pan_file.substring(6));
            return false;
        })
    }


    if (data.aadhar_file === "-" || !data.aadhar_file) {
        document.getElementById("aadhar_link").style.display = "none";
        document.getElementById("aadhar-span").innerHTML = "-";
        document.getElementById("aadhar-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("aadhar_pdf").addEventListener("click", () => {
            window.open(data.aadhar_file.substring(6));
            return false;
        })
    }


    if (data.voter_id_file === "-" || !data.voter_id_file) {
        document.getElementById("voter_link").style.display = "none";
        document.getElementById("voter-span").innerHTML = "-";
        document.getElementById("voter-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("voter_pdf").addEventListener("click", () => {
            window.open(data.voter_id_file.substring(6));
            return false;
        })
    }

    if (data.school_leaving_file === "-" || !data.school_leaving_file) {
        document.getElementById("leaving_link").style.display = "none";
        document.getElementById("leaving-span").innerHTML = "-";
        document.getElementById("leaving-span").classList.toggle("link")
    } else {
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("leaving_pdf").addEventListener("click", () => {
            window.open(data.school_leaving_file.substring(6));
            return false;
        })
    }
}

function socialNetwork(data) {

    let html = ``;
    if (data.slack_username === "-" || !data.slack_username) {
        html += ` <div class="div-inner-block">
    <span class="title">Slack: </span>
    <span class="value span-slack">-</span>
</div>

<div class="div-inner-block">
    <span class="title">Facebook: </span>
    <span class="value span-facebook">-</span>
</div>

<div class="div-inner-block">
    <span class="title">Twitter: </span>
    <span class="value span-twitter">-</span>
</div>

<div class="div-inner-block">
    <span class="title">LinkedIn: </span>
    <span class="value span-linked-in">-</span>
</div>
`


        document.getElementById('social-network').innerHTML = html
    } else {
        html += ` <div class="div-inner-block">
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

}





document.getElementById('submit').addEventListener("click", async () => {
    let formdata = new FormData(document.getElementById("resignation"));
    let result = await generalFetchPost('/resign', formdata);
    
    console.log(result);
    //    if(result)
    console.log(result.statusCode);
    if (result.statusCode == 200) {

        showMsg("","Resignation applied");
        await selfPage();
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "none";
    } else {
        showMsg("",result.message);

    }


    // location.href = "/emp/profile"

    // if(result.status)


})