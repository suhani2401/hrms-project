const page_title = document.getElementById("page-title");
// const {generalFetch,generalFetchPost}  = require('../generalfetch')
page_title.innerText = "Dashboard";

const btn_employee = document.querySelector(".btn-employee");
const employee_list_hr = document.querySelector(".employee-list-hr");
const employeeFilter = document.getElementById("employeeSearchBox");

const btn_candidate = document.querySelector(".btn-candidate");
const list_applicant = document.querySelector(".list-applicant");
const candidateFilter = document.getElementById("candidateSearchBox");

btn_employee.classList.add("active");

activateTab(btn_employee);

function activateTab(tab) {
    if (tab == btn_employee) {
        employeeFilter.removeAttribute("hidden");
        candidateFilter.setAttribute("hidden", '');
        list_applicant.style.display = "none"
        employee_list_hr.style.display = "grid"
        btn_candidate.classList.remove('active');
        btn_employee.classList.add('active');
    }
    else if (tab == btn_candidate) {
        candidateFilter.removeAttribute("hidden");
        employeeFilter.setAttribute("hidden", '');
        list_applicant.style.display = "grid"
        employee_list_hr.style.display = "none"
        btn_candidate.classList.add('active');
        btn_employee.classList.remove('active');
    }

}

btn_employee.addEventListener("click", function () {
    activateTab(btn_employee);
});

btn_candidate.addEventListener("click", function () {
    activateTab(btn_candidate);
});

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.add("active-nav-item");
nav_attendance.classList.remove("active-nav-item");
nav_leaves.classList.remove("active-nav-item");
nav_expense_claims.classList.remove("active-nav-item");
nav_resignation.classList.remove("active-nav-item");

nav_teams.classList.remove("active-nav-item");
document.addEventListener("DOMContentLoaded", async () => {
  getListOfCandidate();
  getListOfEmployee();
  async function getListOfEmployee() {
    let list_of_employee = await generalFetchNew("/hr/list-employee");
    console.log(list_of_employee);
    generateListOfEmployee(list_of_employee);
  }
 
  async function getListOfCandidate() {
    let list_of_candidate = await generalFetchNew("/hr/list-data");
    console.log(list_of_candidate);
    generateListOfCandidate(list_of_candidate);
  }


async function generateListOfCandidate(data) {
  let rowHtml = ``;
  let div = document.getElementById("list-applicant");

  if (data.message == "No Record Found") {
    rowHtml = `<h1 class='s6'>No requests for interview</h1>`;
    div.innerHTML = rowHtml;
  } else {
    rowHtml += `
        <span class="header left-top">
        Candidate id
    </span>
    <span class="header">
        Candidate name
    </span>
    <span class="header">
        Contact
    </span>
    <span class="header">
        Email
    </span>
    <span class="header">
        CV
    </span>
    <span class="header right-top">
        Action
    </span>`;
    data.data.forEach((candidate) => {
      rowHtml += `
               <span class="candidate   candidate-id">${candidate.user_id}</span>
    <span class="candidate  candidate-name">${candidate.fname} ${candidate.lname}</span>
    <span class="candidate  candidate-contact">${candidate.phone}</span>
    <span class="candidate  candidate-email">${candidate.email}</span>
    <span class="candidate  candidate-cv"><div id="dl_link">  <a  class="link" href="${candidate.cvFile}"id="dl_pdf"  target="_blank">View CV</a></div></span>
    <span class="candidate  candidate-action">
        <button id="schedule_${candidate.user_id}" class="schedule-btn">Schedule</button>
        <i id="onboard_${candidate.user_id}" class="fa-solid fa-check onboard"></i>
        <i id="reject_${candidate.user_id}" class="fa-solid fa-xmark reject"></i>
    </span>`;
    });
    div.innerHTML = rowHtml;
    data.data.forEach((candidate) => {
      document
        .getElementById(`schedule_${candidate.user_id}`)
        .addEventListener("click", async () => {
          document.getElementById("dashboard-main").classList.toggle("blured");
          document.getElementById("scheduleForm").style.display = "block";
          // const res = await fetch(`/onboard/${candidate.user_id}`
  
          let html = ``;
  
          html += `<h2>Schedule interview</h2>
                  <form id="schedule-interview">
                      <input type="text" name="interview_venue" id="interview_venue" placeholder="Interview Venue">
                      <input type="date" name="interview_date" id="interview_date" placeholder="Interview Date">
                     <input type="time" name="interview_time" id="interview_time" placeholder="Interview Time"> 
                      <input type="text" name="interviewer" id="interviewer" placeholder="Interviewer name">
                      <div id="formbtns"> <button type="button" class="submit"
                       id="submit_${candidate.user_id}"> Submit </button>
                          <button type="button" id="cancel">Cancel</button>
                      </div>
                  </form>`;
  
          document.getElementById("scheduleForm").innerHTML = html;
  
          const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
          const today_date = current_date_time.split(',')[0];
  
          const interview_date = document.getElementById('interview_date');
  
  
          interview_date.setAttribute('min', yyyyMMdd(today_date));
  
          function yyyyMMdd(date){
            const temp_arr = date.split('/');
  
            return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
          }
  
          document
            .getElementById(`submit_${candidate.user_id}`)
            .addEventListener("click",async () => {
              let formdata = new FormData(
                document.getElementById("schedule-interview")
              );
              formdata.append("email", candidate.email);
              formdata.append("name", candidate.fname + ' ' + candidate.lname);
              console.log(formdata, formdata.interview_venue);
  
              let result = await generalFetchPost("/hr/schedule_mail", formdata);
              if(result.statusCode == 500){
                showMsg(result.message)
              }else{
             await   getListOfCandidate();
             showMsg("","Interview Scheduled")
                document
                  .getElementById("dashboard-main")
                  .classList.toggle("blured");
                document.getElementById("scheduleForm").style.display = "none";
                document.getElementById("schedule-interview").reset();
  
              }
            });
  
          document.getElementById(`cancel`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured");
            document.getElementById("scheduleForm").style.display = "none";
          });
        });
  
      document
        .getElementById(`onboard_${candidate.user_id}`)
        .addEventListener("click", () => {
          document.getElementById("dashboard-main").classList.toggle("blured");
          document.getElementById("approve-form").style.display = "block";
          // document.getElementById("scheduleForm").style.opacity = 1;
          // let div = document.createElement("div")
  
          // document.getElementById("scheduleForm").style.opacity = 1;


          // <input type="text" name="designation" id="designation" placeholder="Designation">


          let html = ``;
          html += `
                  
                         <h2>Employee Details</h2>
          <form id="employee-details">
              <select name="department" id="department">
                  <option value="development">Development</option>
                  <option value="Hr">Hr</option>
                  <option value="design">Design</option>                
                  <option value="Admin">Admin</option>
                  <option value="Web Designing">Web Designing</option>
                  <option value="Marketing">Marketing</option>
                  <option value="seo">SEO</option>
                  <option value="Management">Management</option>
                  <option value="Graphic Designing">Graphic Designing</option>
                  <option value="Networking">Networking</option>
                  <option value="Business Analyst">Business Analyst</option>
                  <option value="Testing">Testing</option>
                  <option value="DevOps">DevOps</option>
                  <option value="Operations Manager">Operations Manager</option>
                  <option value="Solution Architect">Solution Architect</option>
              </select>

              <select id="designation" name="designation">
                        <option value="null" disabled>-- Select Designation --</option>
                        <option value="sde">SDE</option>
                        <option value="Director">Director</option>
                        <option value="CEO">CEO</option>
                        <option value="CTO">CTO</option>
                        <option value="Jr.HR Generalist">Jr. HR Generalist</option>
                        <option value="Sr.HR Generalist">Sr. HR Generalist</option>
                        <option value="Jr.Web Designer">Jr. Web Designer</option>
                        <option value="Sr.Web Designer">Sr. Web Designer</option>
                        <option value="Team Leader">Team Leader</option>
                        <option value="SEO Trainee">SEO Trainee</option>
                        <option value="Jr.SEO Executive">Jr. SEO Executive</option>
                        <option value="Jr. Network Admin">Jr. Network Admin</option>
                        <option value="Sr. Network Admin">Sr. Network Admin</option>
                        <option value="Sr. Business Analyst">Sr. Business Analyst</option>
                        <option value="Jr. Business Analyst">Jr. Business Analyst</option>
                        <option value="Business Analyst - Trainee">Business Analyst - Trainee</option>
                        <option value="Sr. Mobile Developer">Sr. Mobile Developer</option>
                        <option value="Jr. Business Development Executive">Jr. Business Development Executive</option>
                        <option value="Sr. Business Development Executive">Sr. Business Development Executive</option>
                        <option value="Operations Manager">Operations Manager</option>
                        <option value="Team Leader - SEO">Team Leader - SEO</option>
                        <option value="Jr. QA Engineer">Jr. QA Engineer</option>
                        <option value="QA Engineer">QA Engineer</option>
                        <option value="Business Analyst">Business Analyst</option>
                        <option value="Jr. Software Developer">Jr. Software Developer</option>
                        <option value="Sr. Software Developer">Sr. Software Developer</option>
                        <option value="Software Developer">Software Developer</option>
                        <option value="Technical Lead">Technical Lead</option>
                        <option value="Web Designer Trainee">Web Designer Trainee</option>
                        <option value="Web Designer">Web Designer</option>
                        <option value="SEO Executive">SEO Executive</option>
                        <option value="Sr. SEO Executive">Sr. SEO Executive</option>
                        <option value="Team Lead - Web Designer">Team Lead - Web Designer</option>
                        <option value="Sr. Operations Manager">Sr. Operations Manager</option>
                        <option value="Sr. Network Admin">Sr. Network Admin</option>
                        <option value="Business Development Trainee">Business Development Trainee</option>
                        <option value="Business Development Executive">Business Development Executive</option>
                        <option value="Sr. Proofreader">Sr. Proofreader</option>
                        <option value="Solution Architect">Solution Architect</option>
                        <option value="UI/UX Trainee">UI/UX Trainee</option>
                        <option value="Jr. UI/UX Designer">Jr. UI/UX Designer</option>
                        <option value="UI/UX Designer">UI/UX Designer</option>
                        <option value="Sr. UI/UX Designer">Sr. UI/UX Designer</option>
                        <option value="Video Editor">Video Editor</option>
                        <option value="HR Generalist">HR Generalist</option>
                        <option value="Jr. Mobile Developer">Jr. Mobile Developer</option>
                        <option value="Mobile Developer">Mobile Developer</option>
                        <option value="DevOps Engineer">DevOps Engineer</option>
                        <option value="Sr. DevOps Engineer">Sr. DevOps Engineer</option>
                        <option value="Jr. DevOps Engineer">Jr. DevOps Engineer</option>
                        <option value="SDL-1">SDL-1</option>
                        <option value="Jr. HR Recruiter">Jr. HR Recruiter</option>
                        <option value="Sr. Scrum Master">Sr. Scrum Master</option>
                        <option value="Project Coordinator">Project Coordinator</option>
                        <option value="Jr. HR Executive">Jr. HR Executive</option>
                        <option value="HR Manager">HR Manager</option>
                        <option value="SDE-2023">SDE-2023</option>
                        <option value="SED-2024">SED-2024</option>
                        <option value="SDE-2024">SDE-2024</option>
                        <option value="SDE-2025">SDE-2025</option>
                        <option value="HR Executive">HR Executive</option>
                        <option value="Front Desk Executive">Front Desk Executive</option>
                        <option value="Email Marketing Executive">Email Marketing Executive</option>
                   </select>

              <input type="text" name="given_ctc" id="given_ctc" placeholder="Given ctc">
  
              <input type="date" name="joining" id="joining" placeholder="Joining Date">
              <!-- <input type="text" name="interview_time" id="interview_time" placeholder="Interview Time"> -->
  
  
              <div id="formbtns">
                  <button type="button" id="send_${candidate.user_id}" class="send"> Send </button>
                  <button type="button" id="cancel_details">Cancel</button>
              </div>
          </form>
                  `;
              // div.innerHTML = html;
              document.getElementById("approve-form").innerHTML = html;
  
            const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
            const today_date = current_date_time.split(',')[0];
  
            const joining_date = document.getElementById('joining');
  
            joining_date.setAttribute('min', yyyyMMdd(today_date));
  
            function yyyyMMdd(date){
              const temp_arr = date.split('/');
  
              return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
            }
  
              document
                  .getElementById(`send_${candidate.user_id}`)
                  .addEventListener("click", async () => {
                      let formdata = new FormData(
                          document.getElementById("employee-details")
                      );
                      formdata.append("user_id", candidate.user_id);
                      formdata.append("email", candidate.email);
                      formdata.append("fname", candidate.fname);
                      formdata.append("lname", candidate.lname);
                      console.log(formdata);
  
                      let result = await generalFetchPost("/hr/update-onboard", formdata);
                      if (result.statusCode == 200) {
                          showMsg("Onboard", "Employee onboard mail sent successfully...")
                          document.getElementById("employee-details").reset();
                          getListOfCandidate();
  
                      } else {
                          showMsg("",result.data.error)
                      }
                      document.getElementById("approve-form").style.display = "none";
                      document
                          .getElementById("dashboard-main")
                          .classList.toggle("blured");
                  });
              document
                  .getElementById("cancel_details")
                  .addEventListener("click", () => {
                      document.getElementById("approve-form").style.display = "none";
                      document
                          .getElementById("dashboard-main")
                          .classList.toggle("blured");
                  });
          });
  
          document
              .getElementById(`reject_${candidate.user_id}`)
              .addEventListener("click", async () => {
                if(await is_confirm("Sure you want to reject it ")){

                  let formdata = new FormData();
                  formdata.append("user_id", candidate.user_id);
                  formdata.append("email", candidate.email);
                  formdata.append("name", candidate.fname + ' ' + candidate.lname);
                  console.log(formdata);
                  
  
               let result =    await generalFetchPost("/hr/onreject", formdata);
                  if (result.statusCode == 200) {
                      showMsg("Rejection", "Candidate Rejection Mail sent Successfully...");
                      getListOfCandidate();
  
                      
                  } else {
                      showMsg(result.data.error)
                  }
                }
              });
      });
  }
  
}

async function generateListOfEmployee(data) {
  let rowHtml = ``;
  let div = document.getElementById("employee-list-hr");
  if (data.message == "No Record Found") {
    rowHtml = `<h1 class='s6'>No Employee Found</h1>`;
    div.innerHTML = rowHtml;
  } else {
    rowHtml += `
            <span class="header left-top">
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
 
        <span class="header right-top">
            Permissions
        </span>`;
    data.data.forEach((employee) => {
      rowHtml += `
                   <span class="candidate   candidate-id">${employee.emp_id}</span>
        <span class="candidate  candidate-name">${employee.fname} ${employee.lname}</span>
        <span class="candidate  candidate-contact">${employee.phone}</span>
        <span class="candidate  candidate-email">${employee.email}</span>
    
        <span class="candidate  candidate-action">
            <button id="edit_${employee.user_id}" class="schedule-btn">Edit</button>
        </span>
            `;
    });
    div.innerHTML = rowHtml;

    //setTimeout(() => {
      data.data.forEach((employee) => {
        document
          .getElementById(`edit_${employee.user_id}`)
          .addEventListener("click", async () => {
            document
              .getElementById("dashboard-main")
              .classList.toggle("blured");
            document.getElementById("permission-form").style.display = "block";
            // const res = await fetch(`/onboard/${candidate.user_id}`)
            let html = ``;

            html += `<h2>Permissions</h2>
                <form id="permission">
                    <label for="batch_time">Batch Allocation</label>
                    <select id="batch_time" name="batch_time">
                        <option value="--Select Batch--" disabled>--Select Batch--</option>
                        <option value="9:30am to 7:30pm">9:30am to 7:30pm</option>
                   </select>
                    <label for="WFH_allow">Permission for WFH</label>
                   <select id="WFH_allow" name="WFH_allow">
                        <option value="--Select Permission--" disabled>--Select Permission--</option>
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                   </select>
                   <label for="Dept">Change Department</label>
                   <select id="Dept" name="Dept">
                        <option value = '${employee.dept}' >${employee.dept}</option>
                        <option value="development">development</option>
                        <option value="Hr">Hr</option>
                        <option value="Admin">Admin</option>
                        <option value="Web Designing">Web Designing</option>
                        <option value="Development">Development</option>
                        <option value="Marketing">Marketing</option>
                        <option value="seo">SEO</option>
                        <option value="Management">Management</option>
                        <option value="Graphic Designing">Graphic Designing</option>
                        <option value="Networking">Networking</option>
                        <option value="Business Analyst">Business Analyst</option>
                        <option value="Testing">Testing</option>
                        <option value="DevOps">DevOps</option>
                        <option value="Operations Manager">Operations Manager</option>
                        <option value="Solution Architect">Solution Architect</option>
                      </select>
                      <label for="desgn">Change Designation</label>
                        <select id="desgn" name="desgn">
                          <option value="${employee.designation}">${employee.designation}</option>
                          <option value="sde">sde</option>
                          <option value="Director">Director</option>
                          <option value="CEO">CEO</option>
                          <option value="CTO">CTO</option>
                          <option value="Jr.HR Generalist">Jr. HR Generalist</option>
                          <option value="Sr.HR Generalist">Sr. HR Generalist</option>
                          <option value="Jr.Web Designer">Jr. Web Designer</option>
                          <option value="Sr.Web Designer">Sr. Web Designer</option>
                          <option value="Team Leader">Team Leader</option>
                          <option value="SEO Trainee">SEO Trainee</option>
                          <option value="Jr.SEO Executive">Jr. SEO Executive</option>
                          <option value="Jr. Network Admin">Jr. Network Admin</option>
                          <option value="Sr. Network Admin">Sr. Network Admin</option>
                          <option value="Sr. Business Analyst">Sr. Business Analyst</option>
                          <option value="Jr. Business Analyst">Jr. Business Analyst</option>
                          <option value="Business Analyst - Trainee">Business Analyst - Trainee</option>
                          <option value="Sr. Mobile Developer">Sr. Mobile Developer</option>
                          <option value="Jr. Business Development Executive">Jr. Business Development Executive</option>
                          <option value="Sr. Business Development Executive">Sr. Business Development Executive</option>
                          <option value="Operations Manager">Operations Manager</option>
                          <option value="Team Leader - SEO">Team Leader - SEO</option>
                          <option value="Jr. QA Engineer">Jr. QA Engineer</option>
                          <option value="QA Engineer">QA Engineer</option>
                          <option value="Business Analyst">Business Analyst</option>
                          <option value="Jr. Software Developer">Jr. Software Developer</option>
                          <option value="Sr. Software Developer">Sr. Software Developer</option>
                          <option value="Software Developer">Software Developer</option>
                          <option value="Technical Lead">Technical Lead</option>
                          <option value="Web Designer Trainee">Web Designer Trainee</option>
                          <option value="Web Designer">Web Designer</option>
                          <option value="SEO Executive">SEO Executive</option>
                          <option value="Sr. SEO Executive">Sr. SEO Executive</option>
                          <option value="Team Lead - Web Designer">Team Lead - Web Designer</option>
                          <option value="Sr. Operations Manager">Sr. Operations Manager</option>
                          <option value="Sr. Network Admin">Sr. Network Admin</option>
                          <option value="Business Development Trainee">Business Development Trainee</option>
                          <option value="Business Development Executive">Business Development Executive</option>
                          <option value="Sr. Proofreader">Sr. Proofreader</option>
                          <option value="Solution Architect">Solution Architect</option>
                          <option value="UI/UX Trainee">UI/UX Trainee</option>
                          <option value="Jr. UI/UX Designer">Jr. UI/UX Designer</option>
                          <option value="UI/UX Designer">UI/UX Designer</option>
                          <option value="Sr. UI/UX Designer">Sr. UI/UX Designer</option>
                          <option value="Video Editor">Video Editor</option>
                          <option value="HR Generalist">HR Generalist</option>
                          <option value="Jr. Mobile Developer">Jr. Mobile Developer</option>
                          <option value="Mobile Developer">Mobile Developer</option>
                          <option value="DevOps Engineer">DevOps Engineer</option>
                          <option value="Sr. DevOps Engineer">Sr. DevOps Engineer</option>
                          <option value="Jr. DevOps Engineer">Jr. DevOps Engineer</option>
                          <option value="SDL-1">SDL-1</option>
                          <option value="Jr. HR Recruiter">Jr. HR Recruiter</option>
                          <option value="Sr. Scrum Master">Sr. Scrum Master</option>
                          <option value="Project Coordinator">Project Coordinator</option>
                          <option value="Jr. HR Executive">Jr. HR Executive</option>
                          <option value="HR Manager">HR Manager</option>
                          <option value="SDE-2023">SDE-2023</option>
                          <option value="SED-2024">SED-2024</option>
                          <option value="SDE-2024">SDE-2024</option>
                          <option value="SDE-2025">SDE-2025</option>
                          <option value="HR Executive">HR Executive</option>
                          <option value="Front Desk Executive">Front Desk Executive</option>
                          <option value="Email Marketing Executive">Email Marketing Executive</option>
                    </select>
                      
                   
                    <div id="formbtns"> <button type="button" class="submit"
                     id="submit_${employee.user_id}"> Submit </button>
                        <button type="button" id="cancel">Cancel</button>
                    </div>
                </form>`;

                
            document.getElementById("permission-form").innerHTML = html;

            const select_dept = document.getElementById('Dept')
                // console.log(select_dept);

                for(let i=1; i<select_dept.options.length; i++){
                  // console.log("..............................................................", employee.dept);



                  // console.log('shbsh', select_dept.options);

                  if(select_dept.options[i].value == employee.dept || select_dept.options[i].value == null){
                    console.log("department", select_dept.options[i].value);
                    select_dept.remove(i);
                    break;
                  }
                }

                const select_desgn = document.getElementById('desgn')

                for(let j=1; j<select_desgn.options.length; j++){
                  if(select_desgn.options[j].value == employee.designation){
                    console.log("designation", select_desgn.options[j].value);
                    select_desgn.remove(j);
                    break;
                  }
                }


            document
              .getElementById(`submit_${employee.user_id}`)
              .addEventListener("click", async() => {
                let formdata = new FormData(
                  document.getElementById("permission")
                );
                formdata.append("email", employee.email);
                console.log(formdata);

                const result = await generalFetchPost("/hr/permission", formdata);
                if(result.statusCode == 500){
                  showMsg(result.message)
                }else{
               await   getListOfEmployee();
               showMsg("","Permission Updated")
               document
               .getElementById("dashboard-main")
               .classList.toggle("blured");
             document.getElementById("permission-form").style.display =
               "none";
                }

              });
            document.getElementById(`cancel`).addEventListener("click", () => {
              document
                .getElementById("dashboard-main")
                .classList.toggle("blured");
              document.getElementById("permission-form").style.display = "none";
            });
          });
      }, 1000);
  //  });
  }
}

/*----------------------------Search By employee name----------------------------------------- */
document
  .getElementById("employeeSearchBox")
  .addEventListener("input", async (e) => {
    let str = "";
    str += e.target.value;
    console.log(str);

    const formData = new FormData();
    formData.append("name", str);
    console.log("Form data", formData);

    const employeeName = await generalFetchPost(
      "/hr/searchEmployee-listByName",
      formData
    );

    console.log('emloyeeeeeeee',employeeName);
    generateListOfEmployee(employeeName);
  });

/*----------------------------Search By candidate name----------------------------------------- */
document
  .getElementById("candidateSearchBox")
  .addEventListener("input", async (e) => {
    console.log("hii by candi");
    let str = "";
    str += e.target.value;
    console.log(str);

    const formData = new FormData();
    formData.append("name", str);
    console.log("Form data", formData);

    const candidateName = await generalFetchPost(
      "/hr/searchCandidate-listByName",
      formData
    );
    console.log("Candidate ", candidateName);

    generateListOfCandidate(candidateName);
  });

});