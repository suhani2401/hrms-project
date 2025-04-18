const page_title = document.getElementById("page-title");

page_title.innerText = "Attendance";

// i_dashboard.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_dashboard.classList.remove("active-nav-item");
nav_attendance.classList.add("active-nav-item");
nav_leaves.classList.remove("active-nav-item");
nav_expense_claims.classList.remove("active-nav-item");
nav_teams.classList.remove("active-nav-item");
nav_resignation.classList.remove("active-nav-item");

document.addEventListener("DOMContentLoaded", async () => {
  await getList();
  // await getCommentList();
});

// document.addEventListener("DOMContentLoaded", async () => {
//   // for (let i = 1; i < 5; i++) {
//   //   document.getElementById(`edit-btn-${i}`).addEventListener("click", () => {
//   //     document.getElementById("dashboard-main").classList.toggle("blured");
//   //     document.getElementById("editForm").style.display = "block";
//   //     // document.getElementById("scheduleForm").style.opacity = 1;
//   //   });
//   // }
//   // document.getElementById("cancel").addEventListener("click", () => {
//   //   document.getElementById("editForm").style.display = "none";
//   //   document.getElementById("dashboard-main").classList.toggle("blured");
//   // });
//   await getList();
// });

function convertTZ (date, tzString)
{
  return new Date((typeof date === "string" ? new Date(date) : date).toLocaleString("en-US", { timeZone: tzString }));
}

async function getList() {
  let data = await generalFetchNew("/getAttendance");
  console.log(data);  
  generateListHtml(data);
}

function generateListHtml (data)
{
  let html = ``;
  let timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (data.message == "") {
      html += `<h1>No data found</h1>`;
      document.getElementById("emp-list-attendance").innerHTML = html;
    } else if (data.message == "data fetched") {
      html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;
      
      data.data.checkInResult.forEach((checkedIn) =>
      {
        const convertedDate = convertTZ(checkedIn.checkin_time, timeZone);
        html += `
        <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
        <span class="employee emp-name checkin">${checkedIn.fname} ${checkedIn.lname}</span>
        <span class="employee emp-date checkin">${convertedDate.toLocaleDateString()}</span>
        <span class="employee emp-time checkin">${convertedDate.toLocaleTimeString()} </span>
        `;
      });
      //   console.log(data.forgetCheckin);

      data.data.forgetCheckin.forEach((checkedout) => {
        if (checkedout == undefined ) {
        } else
        {
          const convertedDate =(checkedout.checkout_time) ? convertTZ(checkedout.checkout_time, timeZone).toLocaleDateString() : '---';
          html += `
            <span class="employee emp-id forgot">${checkedout.emp_id}</span>
            <span class="employee emp-name forgot">${checkedout.fname} ${checkedout.lname}</span>
            <span class="employee emp-date forgot">${convertedDate}</span>
            <span class="employee emp-time forgot">---</span>
            `;
        }
      });

      data.data.leave_arr.forEach((absent) => {
        if (absent == undefined) {
        } else
        {
          const convertedDate = (absent.checkout_time) ? convertTZ(absent.checkout_time, timeZone).toLocaleDateString() : '---';
          html += `
            <span class="employee emp-id leave">${absent.emp_id}</span>
            <span class="employee emp-name leave">${absent.fname} ${absent.lname}</span>
            <span class="employee emp-date leave">${convertedDate}</span>
            <span class="employee emp-time leave">---</span>
            `;
        }
      });
    } else if (data.message == "Attendance Filter By Check in done") {
      html += ` <span class="header left-top">Employee id</span>
      <span class="header">Employee Name</span>
      <span class="header">Date</span>
      <span class="header right-top">Time</span>`;
      data.data.forEach((checkedIn) => {
        // console.log(checkedIn);
        const convertedDate = convertTZ(checkedIn.checkin_time, timeZone);
        html += `
          <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
          <span class="employee emp-name checkin">${checkedIn.fname} ${checkedIn.lname}</span>
          <span class="employee emp-date checkin">${convertedDate.toLocaleDateString()}</span>
          <span class="employee emp-time checkin">${convertedDate.toLocaleTimeString()} </span>
          `;
      });
    } else if (
      data.message == "Attendance Filter By Check out done"
    ) {
      html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;
      data.data.forEach((checkedout) =>
      {
        const convertedDate = (checkedout.checkout_time) ? convertTZ(checkedout.checkout_time, timeZone).toLocaleDateString() : '---';
        html += `
              <span class="employee emp-id leave">${checkedout.emp_id}</span>
              <span class="employee emp-name leave">${checkedout.fname} ${checkedout.lname}</span>
              <span class="employee emp-date leave">${convertedDate}</span>
              <span class="employee emp-time leave">---</span>
              `;
      });
    } else if (
      data.message == "Attendance Filter By Forget Check in done"
    ) {
      html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;
      data.data.forEach((absent) => {
        if (absent == undefined) {
        } else {
          // console.log("filter", absent);
          const convertedDate =  (absent.checkout_time) ? convertTZ(absent.checkout_time, timeZone).toLocaleDateString() : '---';
          html += `
              <span class="employee emp-id forgot">${absent.emp_id}</span>
              <span class="employee emp-name forgot">${absent.fname} ${absent.lname}</span>
              <span class="employee emp-date forgot">${convertedDate}</span>
              <span class="employee emp-time forgot">---</span>
              `;
        }
      });
    } else {
    }
    document.getElementById("emp-list-attendance").innerHTML = html;
}

async function getCommentList(date) {
  let data = await getData("/hr/getComments", { date });
  console.log(data);
  generateCommentListHtml(data.data);
}

let date = document.getElementById("date");
date.value = new Date().toJSON().slice(0, 10);
date = date.value;
getCommentList(date);

document.getElementById("date").addEventListener("change", () => {
  date = document.getElementById("date").value;
  console.log(date);
  getCommentList(date);
});

function generateCommentListHtml(data) {
  let html = ``;

  if (data.length == 0) {
    html += `<h2 class="comment">No Comments</h2>`
    document.getElementById('emp-list-attendance-edit').innerHTML = html;
  } else {
    html += `   <span class="header left-top">Employee id</span>
    <span class="header">Employee Name</span>
    <span class="header">Comments</span>
    <span class="header right-top">Edit</span>`;
    data.forEach((comment) => {
      html += `
                  <span class="employee emp-id ">${comment.emp_id}</span>
        <span class="employee emp-name ">${comment.fname} ${comment.lname}</span>
        <span class="employee emp-comment ">${comment.comment}</span>
        <span class="employee emp-edit "><button class="edit-btn" id="edit-btn-${comment.id}">Edit</button></span>
            `;
    });
    document.getElementById("emp-list-attendance-edit").innerHTML = html;

    data.forEach((comment) => {
      document
        .getElementById(`edit-btn-${comment.id}`)
        .addEventListener("click", async () => {
          document.getElementById("dashboard-main").classList.toggle("blured");
          document.getElementById("editForm").style.display = "block";
          // document.getElementById('data-for-comment-solve').style.display = "block";

          let userBreakData = await getData("/hr/all-breakin-data", {
            user_id: comment.user_id,
          });
          let userCheckData = await getData("/hr/get-user-checkin", {
            user_id: comment.user_id,
          });
          console.log(userBreakData);
          console.log(userCheckData);

          let Html = ``;

          Html += `
                 <h2 class="edit-div">Edit Time</h2>
               <form id="edit-form-hr-time">
              <div class="lable-input first-row">
                <label for="emp_id">Employee Id</label>
                <input type="text" name="emp_id" id="emp_id" readonly value="${comment.emp_id}">
                <input  name="comment_id" value="${comment.id}" hidden >

            

                <label for="emp_name">Employee Name</label>
                <input type="text" name="emp_name" id="emp_name" readonly value="${comment.fname} ${comment.lname}">
       
       
                <label for="comment">Comment</label>
                <input type="text" name="comment" id="comment" readonly  value="${comment.comment}">
           
            </div>

            
            <div  class="lable-input grid-layout">`;

          //if(userCheckData)
          userCheckData.data.forEach((checkindata) => {
            if (checkindata.checkin_time != undefined || checkindata.checkin_time != null) {
              console.log(checkindata.checkin_time.slice(-1));
              Html += `<label for="chekin_time">Checkin Time</label>
                                                <input name="checkin_id" value="${checkindata.id
                }" hidden>
<input type="datetime-local" name="chekin_time" id="chekin_time" value="${checkindata.checkin_time.slice(
                  0,
                  23
                )}" >`;
            } else {
              Html += `<label for="chekin_time">Checkin Time</label><input type="datetime-local" name="chekin_time" id="chekin_time" >`;
            }

            if (checkindata.checkout_time != undefined || checkindata.checkout_time != null) {
              Html += `<label for="checkout_time">Checkout Time</label><input type="datetime-local" name="checkout_time" id="checkout_time" value="${checkindata.checkout_time.slice(
                0,
                23
              )}" min="${checkindata.checkin_time.slice(
                  0,
                  23
                )}">`;
            } else {
              Html += `<label for="checkout_time">Checkout Time</label><input type="datetime-local" name="checkout_time" id="checkout_time" min="${checkindata.checkin_time.slice(
                  0,
                  23
                )}">`;
            }
          });

          userBreakData.data.forEach((breakdata) => {
            if (breakdata.breakin_time != undefined || breakdata.breakin_time !=null) {
              Html += `<label for="breakin_time">Breakin Time</label>
                        <input name="breakin_id[]" value="${breakdata.id}" hidden>
                <input type="datetime-local" name="breakin_time[]" id="breakin_time" value="${breakdata.breakin_time.slice(
                0,
                23
              )}" >`;
            } else {
              Html += ` <label for="breakin_time">Breakin Time</label>
                <input type="datetime-local" name="breakin_time[]" id="breakin_time" >`;
            }
            if (breakdata.breakout_time != undefined || breakdata.breakout_time != null)  {
              Html += `  <label for="breakout_time">Breakout Time</label>
                          

                <input type="datetime-local" name="breakout_time[]" id="breakout_time"  value="${breakdata.breakout_time.slice(
                  0,
                  23
                )}" min="${breakdata.breakin_time.slice(
                0,
                23
              )}" >`;
            } else {
              Html += `

                <label for="breakout_time">Breakout Time</label>
                <input type="datetime-local" name="breakout_time[]" id="breakout_time" min="${breakdata.breakin_time.slice(
                0,
                23
              )}" >
                `;
            }
          });

          Html += `

            </div > 
        </form >

                    <div class=" lable-input btns" >
                        <button type="button" class="edit" id="edit-${comment.id}">Edit</button>
                        <button type="button" id="cancel">Cancel</button>
                    </div>

                `;

          document.getElementById("editForm").innerHTML = Html;

          document.getElementById("cancel").addEventListener("click", () => {
            document.getElementById("editForm").style.display = "none";
            document
              .getElementById("dashboard-main")
              .classList.toggle("blured");
          });

          document
            .getElementById(`edit-${comment.id}`)
            .addEventListener("click", async () => {
              const formdata = new FormData(
                document.getElementById("edit-form-hr-time")
              );
              console.log(formdata);
              const data = await generalFetchPost(
                "/hr/update-comment",
                formdata
              );

              let date = document.getElementById("date");
              date.value = new Date().toJSON().slice(0, 10);
              date = date.value;
              getCommentList(date);
              if (data.statusCode == 200) {
                // document.getElementById("permission").reset();\
                showMsg("",data.message);
            } else {
                showMsg("",data.message)
            }
              document.getElementById("editForm").style.display = "none";
              document
                .getElementById("dashboard-main")
                .classList.toggle("blured");
            });
          // document.getElementById("scheduleForm").style.opacity = 1;
        });
    });
  }
}

/*---------------------------------Attendance Filter By Activity Status------------------------ */
document
  .getElementById("checkin-status")
  .addEventListener("change", async () => {
    const status = document.getElementById("checkin-status").value;
    console.log(status);

    let formData = new FormData();
    formData.append("activityStatus", status);

    const activityStatus = await generalFetchPost(
      "/hr/attendance/filterByActivityStatus",
      formData
    );
    console.log(activityStatus);
    generateListHtml(activityStatus)
  });

/*---------------------------------Attendance Search By Employee Name------------------------ */
document.getElementById("searchByName").addEventListener("input", async (e) => {
  let str = "";
  str += e.target.value;
  console.log(str);

  let formData = new FormData();
  formData.append("empName", str);

  const hrAttendanceSearchByName = await generalFetchPost(
    "/hr/attendance/searchByName",
    formData
  );
  console.log(hrAttendanceSearchByName);
  generateListHtml(hrAttendanceSearchByName)
});

/*---------------------------------Attendance Filter By Date----------------------------------- */
document
  .getElementById("searchBydate")
  .addEventListener("change", async (e) => {
    const date = document.getElementById("searchBydate").value;
    console.log(date);
    let formData = new FormData();
    formData.append("date", date);

    const hrAttendanceFilterByDate = await generalFetchPost(
      "/hr/attendance/filterByDate",
      formData
    );
    console.log(hrAttendanceFilterByDate);
    generateListHtml(hrAttendanceFilterByDate)
  });

// const tbl_resolve_comments = document.getElementById('emp-list-attendance-edit');

const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
const today_date = current_date_time.split(',')[0];

const filter_date = document.getElementById('searchBydate');

filter_date.setAttribute('max', yyyyMMdd(today_date));

function yyyyMMdd(date){
  const temp_arr = date.split('/');

  return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
}
