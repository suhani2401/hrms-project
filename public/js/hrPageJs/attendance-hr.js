

const page_title = document.getElementById('page-title');

page_title.innerText = 'Attendance';

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.remove('active-nav-item');
nav_attendance.classList.add('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_teams.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')


document.addEventListener("DOMContentLoaded", async () => {


    await getList();
    await getCommentList();
})


async function getList() {
    let data = await generalFetch("/getAttendance");
    console.log(data);
    generateListHtml(data)

}

function generateListHtml(data) {
    let html = ``;
    if (data.length == 0) {
        html += `<h1>No data found</h1>`
    } else {
        html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;

        data.checkInResult.forEach(checkedIn => {
            html += `
        <span class="employee emp-id pre">${checkedIn.emp_id}</span>
        <span class="employee emp-name pre">${checkedIn.fname}</span>
        <span class="employee emp-date pre">${checkedIn.checkin_time.substring(0, 10)}</span>
        <span class="employee emp-time pre">${checkedIn.checkin_time.substring(11, 19)} </span>
        `
        });
        // console.log(data.forgetCheckin);

        data.forgetCheckin.forEach(checkedout => {
            if (checkedout == undefined) {

            } else {
                html += `
            <span class="employee emp-id abs">${checkedout.emp_id}</span>
            <span class="employee emp-name abs">${checkedout.fname}</span>
            <span class="employee emp-date abs">${checkedout.checkout_time.substring(0, 10)}</span>
            <span class="employee emp-time abs">${checkedout.checkout_time.substring(11, 19)} </span>
            `
            }
        });

        data.leave_arr.forEach(absent => {
            if (absent == undefined) {

            } else {
                html += `
            <span class="employee emp-id leave">${absent.emp_id}</span>
            <span class="employee emp-name leave">${absent.fname}</span>
            <span class="employee emp-date leave">${absent.checkout_time.substring(0, 10)}</span>
            <span class="employee emp-time leave">${absent.checkout_time.substring(11, 19)} </span>
            `
            }
        });


        document.getElementById("emp-list-attendance").innerHTML = html
    }

}




async function getCommentList() {
    let data = await generalFetch('/hr/getComments');
    console.log(data);
    generateCommentListHtml(data);

}

function generateCommentListHtml(data) {
    let html = ``;
    html += `   <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Comments</span>
        <span class="header right-top">Edit</span>`

    if (data.length == 0) {
        html += `<h2>No Comments for today...moj kro</h2>`
        document.getElementById('emp-list-attendance-edit').innerHTML = html;
    } else {
        data.forEach((comment => {
            html += `
                  <span class="employee emp-id ">${comment.emp_id}</span>
        <span class="employee emp-name ">${comment.fname} ${comment.lname}</span>
        <span class="employee emp-comment ">${comment.comment}</span>
        <span class="employee emp-edit "><button class="edit-btn" id="edit-btn-${comment.id}">Edit</button></span>
            `
        }));
        document.getElementById('emp-list-attendance-edit').innerHTML = html;


        data.forEach(comment => {
            document.getElementById(`edit-btn-${comment.id}`).addEventListener("click", async () => {
                document.getElementById("dashboard-main").classList.toggle("blured")
                document.getElementById("editForm").style.display = "block";
                // document.getElementById('data-for-comment-solve').style.display = "block";


                let userBreakData = await getData('/hr/all-breakin-data', { user_id: comment.user_id })
                let userCheckData = await getData('/hr/get-user-checkin', { user_id: comment.user_id })
                console.log(userBreakData);
                console.log(userCheckData);



                let Html = ``

                Html += `
                 <h2>Edit Time</h2>
               <form id="edit-form-hr-time">
              <div class="lable-input first-row">
                <label for="emp_id">Employee Id</label>
                <input type="text" name="emp_id" id="emp_id" readonly value="${comment.emp_id}">
            

                <label for="emp_name">Employee Name</label>
                <input type="text" name="emp_name" id="emp_name" readonly value="${comment.fname} ${comment.lname}">
       
       
                <label for="comment">Comment</label>
                <input type="text" name="comment" id="comment" readonly  value="${comment.comment}">
           
            </div>

            
            <div  class="lable-input grid-layout">`


                userCheckData.data.forEach(checkindata => {
                    if (checkindata.checkin_time != undefined) {
                        console.log(checkindata.checkin_time.slice(-1));
                        Html += `<label for="chekin_time">Checkin Time</label>
                                                <input name="checkin_id" value="${checkindata.id}" hidden>
<input type="datetime-local" name="chekin_time" id="chekin_time" value="${checkindata.checkin_time.slice(0, 23)}" >`

                    } else {

                        Html += `<label for="chekin_time">Checkin Time</label><input type="datetime-local" name="chekin_time" id="chekin_time" >`
                    }



                    if (checkindata.checkout_time != undefined) {
                        Html += `<label for="checkout_time">Checkout Time</label><input type="datetime-local" name="checkout_time" id="checkout_time" value="${checkindata.checkout_time.slice(0, 23)}" >`

                    } else {

                        Html += `<label for="checkout_time">Checkout Time</label><input type="datetime-local" name="checkout_time" id="checkout_time" >`
                    }

                })

                userBreakData.data.forEach(breakdata => {
                    if (breakdata.breakout_time != undefined) {
                        Html += `<label for="breakin_time">Breakin Time</label>
                        <input name="breakin_id" value="${breakdata.id}" hidden>
                <input type="datetime-local" name="breakin_time[]" id="breakin_time" value="${breakdata.breakin_time.slice(0, 23)}" >`
                    } else {
                        Html += ` <label for="breakin_time">Breakin Time</label>
                <input type="datetime-local" name="breakin_time[]" id="breakin_time" >`
                    }
                    if (breakdata.breakin_time != undefined) {
                        Html += `  <label for="breakout_time">Breakout Time</label>
                                                <input name="breakin_id" value="${breakdata.id}" hidden>

                <input type="datetime-local" name="breakout_time[]" id="breakout_time"  value="${breakdata.breakout_time.slice(0, 23)}" >`
                    } else {
                        Html += `

                <label for="breakout_time">Breakout Time</label>
                <input type="datetime-local" name="breakout_time[]" id="breakout_time" >`
                    }
                })

                Html += `

            </div > 
        </form >

                    <div class=" lable-input btns" >
                        <button type="button" class="edit" id="edit-${comment.id}">Edit</button>
                        <button type="button" id="cancel">Cancel</button>
                    </div>

                `




                document.getElementById("editForm").innerHTML = Html;


                document.getElementById('cancel').addEventListener("click", () => {
                    document.getElementById("editForm").style.display = "none";
                    document.getElementById("dashboard-main").classList.toggle("blured")
                })

                document.getElementById(`edit-${comment.id}`).addEventListener("click", async () => {
                    const formdata = new FormData(document.getElementById("edit-form-hr-time"));
                    console.log(formdata);
                    const data = await generalFetchPost("/hr/update-comment",formdata)

                })
                // document.getElementById("scheduleForm").style.opacity = 1;
            })
        })
    }

}