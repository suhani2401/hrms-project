const page_title = document.getElementById("page-title");
// const {generalFetch,generalFetchPost}  = require('../generalfetch')
page_title.innerText = "Dashboard";

const btn_employee = document.querySelector('.btn-employee');
const employee_list_hr = document.querySelector('.employee-list-hr');
const employeeFilter = document.getElementById('employeeSearchBox');


const btn_candidate = document.querySelector('.btn-candidate');
const list_applicant = document.querySelector('.list-applicant');
const candidateFilter = document.getElementById('candidateSearchBox');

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
    // for (let i = 1; i < 7; i++) {
    //     document.getElementById(`schedule_${i}`).addEventListener("click", () => {
    //         document.getElementById("dashboard-main").classList.toggle("blured")
    //         document.getElementById("scheduleForm").style.display = "block";
    //         // document.getElementById("scheduleForm").style.opacity = 1;
    //     })
    // }
    // for (let i = 1; i < 7; i++) {
    //     document.getElementById(`onboard_${i}`).addEventListener("click", () => {
    //         document.getElementById("dashboard-main").classList.toggle("blured")
    //         document.getElementById("approve-form").style.display = "block";
    //         // document.getElementById("scheduleForm").style.opacity = 1;
    //     })
    // }
    let list_of_employee = await generalFetch("/hr/list-employee");
    console.log(list_of_employee);
    generateListOfEmployee(list_of_employee);

    let list_of_candidate = await generalFetch("/hr/list-data");
    // getListOfCandidates()

    //   console.log(list_of_candidate);

    generateListOfCandidate(list_of_candidate);
});

// async function generalFetch(url) {
//     try {
//         const response = await fetch(url);
//         const data = await response.json();
//         console.log(data);
//         // generateListOfCandidate(data.data);
//         return data.data;
//     } catch (error) {
//         console.log(error);

//     }
// }

// async function generalFetchPost(url, empdata) {
//     // console.log(empdata);

//     try {
//         const response = await fetch(url, {
//             // headers :{ "Content-Type" : "application/json"},
//             method: "post",
//             body: empdata,

//         });
//         const data = await response.json();
//         console.log(data);

//         // return data.data;
//     } catch (error) {
//         console.log(error);

//     }
// }

async function generateListOfCandidate(data) {
    // data.forEach(candidate => {

    //     let htmlBtn = `<button type="button" id="send_${candidate.user_id}"> Send </button>
    //                     <button type="button" id="cancel_details">Cancel</button> -->

    //             `
    //     document.getElementById("formbtns").innerHTML = htmlBtn;
    // })

    let rowHtml = ``;
    let div = document.getElementById("list-applicant");

    if (data.length == 0) {
        rowHtml += `<h1 class='s6'>No requests for interview</h1>`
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
    </span>`
        data.forEach(candidate => {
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
    </span>`
        });
        div.innerHTML = rowHtml;
    }






    data.forEach(candidate => {
        document.getElementById(`schedule_${candidate.user_id}`).addEventListener("click", async () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("scheduleForm").style.display = "block";
            // const res = await fetch(`/onboard/${candidate.user_id}`)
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
                </form>`


            document.getElementById("scheduleForm").innerHTML = html;

            document.getElementById(`submit_${candidate.user_id}`).addEventListener("click", async () => {
                let formdata = new FormData(document.getElementById("schedule-interview"));
                formdata.append("email", candidate.email);
                console.log(formdata, formdata.interview_venue);


                let result = await generalFetchPost("/hr/schedule_mail", formdata);
                if (result.statusCode == 200) {
                    showMsg("Schedule", "Interview Scheduled and mail sent sucessfully")
                    document.getElementById("schedule-interview").reset();
                } else {
                    showMsg(result.data.error)
                }
                document.getElementById("dashboard-main").classList.toggle("blured")
                document.getElementById("scheduleForm").style.display = "none";
            }
            )

            document.getElementById(`cancel`).addEventListener("click", () => {
                document.getElementById("dashboard-main").classList.toggle("blured")
                document.getElementById("scheduleForm").style.display = "none";
            })

        })

        document.getElementById(`onboard_${candidate.user_id}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("approve-form").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
            // let div = document.createElement("div")

            // document.getElementById("scheduleForm").style.opacity = 1;
            let html = ``;
            html += `
                
                       <h2>Employee Details</h2>
        <form id="employee-details">
            <select name="department" id="department">
                <option value="Hr">Hr</option>
                <option value="development">Development</option>
                <option value="design">Design</option>
            </select>

            <input type="text" name="designation" id="designation" placeholder="Designation">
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
                        showMsg("Onboard", "Employee onboard Mail set Successfully...")
                        document.getElementById("employee-details").reset();

                    } else {
                        showMsg(result.data.error)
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
                let formdata = new FormData();
                formdata.append("user_id", candidate.user_id);
                formdata.append("email", candidate.email);
                console.log(formdata);

             let result =    await generalFetchPost("/hr/onreject", formdata);
                if (result.statusCode == 200) {
                    showMsg("Rejection", "Candidate Rejection Mail set Successfully...")
                    
                } else {
                    showMsg(result.data.error)
                }
            });
    });
}

async function generateListOfEmployee(data) {
    let rowHtml = ``;
    let div = document.getElementById("employee-list-hr");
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
        </span>`
    data.forEach(employee => {
        rowHtml += `
                   <span class="candidate   candidate-id">${employee.emp_id}</span>
        <span class="candidate  candidate-name">${employee.fname} ${employee.lname}</span>
        <span class="candidate  candidate-contact">${employee.phone}</span>
        <span class="candidate  candidate-email">${employee.email}</span>
    
        <span class="candidate  candidate-action">
            <button id="schedule_${employee.user_id}" class="schedule-btn">Edit</button>
        </span>
            `
    });
    div.innerHTML = rowHtml;

    setTimeout(() => {
        data.forEach(employee => {
            document.getElementById(`schedule_${employee.user_id}`).addEventListener("click", async () => {
                document.getElementById("dashboard-main").classList.toggle("blured")
                document.getElementById("permission-form").style.display = "block";
                // const res = await fetch(`/onboard/${candidate.user_id}`)
                let html = ``;

                html += `<h2>Permissions</h2>
                <form id="permission">
                    <label for="batch_time">Batch Allocation</label>
                    <select id="batch_time" name="batch_time">
                        <option value="--Select Batch--">--Select Batch--</option>
                        <option value="9:30am to 7:30pm">9:30am to 7:30pm</option>
                        <option value="10:30pm to 8:30am">10:30pm to 8:30am</option>
                   </select>
                    <label for="WFH_allow">Permission for WFH</label>
                   <select id="WFH_allow" name="WFH_allow">
                        <option value="--Select Permission--">--Select Permission--</option>
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                   </select>
                    <div id="formbtns"> <button type="button" class="submit"
                     id="submit_${employee.user_id}"> Submit </button>
                        <button type="button" id="cancel">Cancel</button>
                    </div>
                </form>`;

                document.getElementById("permission-form").innerHTML = html;

                document
                    .getElementById(`submit_${employee.user_id}`)
                    .addEventListener("click", async () => {
                        let formdata = new FormData(
                            document.getElementById("permission")
                        );
                        formdata.append("email", employee.email);
                        console.log(formdata);

                        document
                            .getElementById("dashboard-main")
                            .classList.toggle("blured");
                        document.getElementById("permission-form").style.display = "none";

                        let result = await generalFetchPost("/hr/permission", formdata);
                        console.log(result.message);
                        if (result.statusCode == 200) {
                            document.getElementById("permission").reset();
                            showMsg("Permission added")
                        } else {
                            showMsg(result.data.error)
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
    });
}


/*----------------------------Search By employee name----------------------------------------- */
document.getElementById("employeeSearchBox").addEventListener("input", async (e) => {
    let str = "";
    str += e.target.value;
    console.log(str);

    const formData = new FormData();
    formData.append("name", str);
    console.log("Form data", formData);

    const employeeName = await generalFetchPost("/hr/searchEmployee-listByName", formData);

    console.log(employeeName);
    let html = "";
    if (employeeName.message == 'No Record Found') {
        html = `<h1>No Employee Onboarded</h1>`
    } else {
        html += `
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
            </span>`
        employeeName.data.forEach(employee => {
            html += `
                       <span class="candidate   candidate-id">${employee.emp_id}</span>
            <span class="candidate  candidate-name">${employee.fname} ${employee.lname}</span>
            <span class="candidate  candidate-contact">${employee.phone}</span>
            <span class="candidate  candidate-email">${employee.email}</span>
            <span class="candidate  candidate-action">
                <button id="schedule_${employee.user_id}" class="schedule-btn">Edit</button>
            </span>
                `
        });
    }
    document.getElementById("employee-list-hr").innerHTML = html;
});

/*----------------------------Search By candidate name----------------------------------------- */
document.getElementById('candidateSearchBox').addEventListener('input', async (e) => {
    console.log("hii by candi");
    let str = "";
    str += e.target.value;
    console.log(str);

    const formData = new FormData();
    formData.append("name", str);
    console.log("Form data", formData);

    const candidateName = await generalFetchPost("/hr/searchCandidate-listByName", formData);
    console.log("Candidate ", candidateName);
    console.log(candidateName.cvFile);
    let chtml = "";
    if (candidateName.message == 'No Record Found') {
        chtml += `<h1 class='s6'>No requests for interview</h1>`
        document.getElementById("list-applicant").innerHTML = chtml;
    } else {
        chtml += `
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
        </span>`
        candidateName.data.forEach(candidate => {
            chtml += `
                   <span class="candidate   candidate-id">${candidate.user_id}</span>
        <span class="candidate  candidate-name">${candidate.fname} ${candidate.lname}</span>
        <span class="candidate  candidate-contact">${candidate.phone}</span>
        <span class="candidate  candidate-email">${candidate.email}</span>
        <span class="candidate  candidate-cv"><div id="dl_link">  <a  class="link" href="${candidate.cvFile}"id="dl_pdf" target="_blank">View PDF</a></div>
        <span class="candidate  candidate-action">
            <button id="schedule_${candidate.user_id}" class="schedule-btn">Schedule</button>
            <i id="onboard_${candidate.user_id}" class="fa-solid fa-check onboard"></i>
            <i id="reject_${candidate.user_id}" class="fa-solid fa-xmark reject"></i>
        </span>`
        });
        document.getElementById("list-applicant").innerHTML = chtml;

        // if (data.marksheet_file === "-" || !data.marksheet_file) {
        //     document.getElementById("marksheet_link").style.display = "none";
        //     document.getElementById("marksheet-span").innerHTML = "-";
        //     document.getElementById("marksheet-span").classList.toggle("link")
        // } else {
        //     // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        //     document.getElementById("marksheet_pdf").addEventListener("click", () => {
        //         window.open(data.marksheet_file.substring(6));
        //         return false;
        //     })
        // }
    }
    candidateName.data.forEach(candidate => {
        document.getElementById(`schedule_${candidate.user_id}`).addEventListener("click", async () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("scheduleForm").style.display = "block";
            // const res = await fetch(`/onboard/${candidate.user_id}`)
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
                    </form>`


            document.getElementById("scheduleForm").innerHTML = html;

            document.getElementById(`submit_${candidate.user_id}`).addEventListener("click", () => {
                let formdata = new FormData(document.getElementById("schedule-interview"));
                formdata.append("email", candidate.email);
                console.log(formdata);

                generalFetchPost("/hr/schedule_mail", formdata);
            })

            document.getElementById(`cancel`).addEventListener("click", () => {
                document.getElementById("dashboard-main").classList.toggle("blured")
                document.getElementById("scheduleForm").style.display = "none";
            })

        })

        document.getElementById(`onboard_${candidate.user_id}`).addEventListener("click", () => {
            document.getElementById("dashboard-main").classList.toggle("blured")
            document.getElementById("approve-form").style.display = "block";
            // document.getElementById("scheduleForm").style.opacity = 1;
            // let div = document.createElement("div")

            // document.getElementById("scheduleForm").style.opacity = 1;
            let html = ``;
            html += `
                    
                           <h2>Employee Details</h2>
            <form id="employee-details">
                <select name="department" id="department">
                    <option value="Hr">Hr</option>
                    <option value="development">Development</option>
                    <option value="design">Design</option>
                </select>
    
                <input type="text" name="designation" id="designation" placeholder="Designation">
                <input type="text" name="given_ctc" id="given_ctc" placeholder="Given ctc">
    
                <input type="date" name="joining" id="joining" placeholder="Joining Date">
                <!-- <input type="text" name="interview_time" id="interview_time" placeholder="Interview Time"> -->
    
    
                <div id="formbtns">
                    <button type="button" id="send_${candidate.user_id}" class="send"> Send </button>
                    <button type="button" id="cancel_details">Cancel</button>
                </div>
            </form>
                    `
            // div.innerHTML = html;
            document.getElementById("approve-form").innerHTML = html;

            document.getElementById(`send_${candidate.user_id}`).addEventListener("click", () => {
                let formdata = new FormData(document.getElementById("employee-details"));
                formdata.append("user_id", candidate.user_id);
                formdata.append("email", candidate.email);
                formdata.append("fname", candidate.fname);
                formdata.append("lname", candidate.lname);
                console.log(formdata);

                generalFetchPost("/hr/update-onboard", formdata);

                document.getElementById("approve-form").style.display = "none";
                document.getElementById("dashboard-main").classList.toggle("blured")
            })
            document.getElementById("cancel_details").addEventListener("click", () => {
                document.getElementById("approve-form").style.display = "none";
                document.getElementById("dashboard-main").classList.toggle("blured")
            })
        })

        document.getElementById(`reject_${candidate.user_id}`).addEventListener("click", async () => {
            let formdata = new FormData();
            formdata.append("user_id", candidate.user_id)
            formdata.append("email", candidate.email);
            console.log(formdata);

            generalFetchPost('/hr/onreject', formdata);
        })
    })
})