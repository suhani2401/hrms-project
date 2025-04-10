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
  for (let i = 1; i < 5; i++) {
    document.getElementById(`edit-btn-${i}`).addEventListener("click", () => {
      document.getElementById("dashboard-main").classList.toggle("blured");
      document.getElementById("editForm").style.display = "block";
      // document.getElementById("scheduleForm").style.opacity = 1;
    });
  }
  document.getElementById("cancel").addEventListener("click", () => {
    document.getElementById("editForm").style.display = "none";
    document.getElementById("dashboard-main").classList.toggle("blured");
  });
  await getList();
});

async function getList() {
  let data = await generalFetch("/getAttendance");
  console.log(data);
  generateListHtml(data);
}

function generateListHtml(data) {
  let html = ``;
  if (data.length == 0) {
    html += `<h1>No data found</h1>`;
  } else {
    html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;

    data.checkInResult.forEach((checkedIn) => {
      html += `
        <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
        <span class="employee emp-name checkin">${checkedIn.fname}</span>
        <span class="employee emp-date checkin">${checkedIn.checkin_time.substring(
          0,
          10
        )}</span>
        <span class="employee emp-time checkin">${checkedIn.checkin_time.substring(
          11,
          19
        )} </span>
        `;
    });
    console.log(data.forgetCheckin);

    data.forgetCheckin.forEach((checkedout) => {
      if (checkedout == undefined) {
      } else {
        html += `
            <span class="employee emp-id onleave">${checkedout.emp_id}</span>
            <span class="employee emp-name onleave">${checkedout.fname}</span>
            <span class="employee emp-date onleave">${checkedout.checkout_time.substring(
              0,
              10
            )}</span>
            <span class="employee emp-time onleave">${checkedout.checkout_time.substring(
              11,
              19
            )} </span>
            `;
      }
    });

    data.leave_arr.forEach((absent) => {
      if (absent == undefined) {
      } else {
        html += `
            <span class="employee emp-id absent">${absent.emp_id}</span>
            <span class="employee emp-name absent">${absent.fname}</span>
            <span class="employee emp-date absent">${absent.checkout_time.substring(
              0,
              10
            )}</span>
            <span class="employee emp-time absent">${absent.checkout_time.substring(
              11,
              19
            )} </span>
            `;
      }
    });
    document.getElementById("emp-list-attendance").innerHTML = html;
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

    let html = ``;
    if (activityStatus.message == "") {
      html += `<h1>No data found</h1>`;
      document.getElementById("emp-list-attendance").innerHTML = html;
    } else if (activityStatus.message == "data fetched") {
      html += ` <span class="header left-top">Employee id</span>
        <span class="header">Employee Name</span>
        <span class="header">Date</span>
        <span class="header right-top">Time</span>`;

      activityStatus.data.checkInResult.forEach((checkedIn) => {
        html += `
        <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
        <span class="employee emp-name checkin">${checkedIn.fname}</span>
        <span class="employee emp-date checkin">${checkedIn.checkin_time.substring(
          0,
          10
        )}</span>
        <span class="employee emp-time checkin">${checkedIn.checkin_time.substring(
          11,
          19
        )} </span>
        `;
      });
      //   console.log(data.forgetCheckin);

      activityStatus.data.forgetCheckin.forEach((checkedout) => {
        if (checkedout == undefined) {
        } else {
          html += `
            <span class="employee emp-id onleave">${checkedout.emp_id}</span>
            <span class="employee emp-name onleave">${checkedout.fname}</span>
            <span class="employee emp-date onleave">${checkedout.checkout_time.substring(
              0,
              10
            )}</span>
            <span class="employee emp-time onleave">${checkedout.checkout_time.substring(
              11,
              19
            )} </span>
            `;
        }
      });

      activityStatus.data.leave_arr.forEach((absent) => {
        if (absent == undefined) {
        } else {
          html += `
            <span class="employee emp-id absent">${absent.emp_id}</span>
            <span class="employee emp-name absent">${absent.fname}</span>
            <span class="employee emp-date absent">${absent.checkout_time.substring(
              0,
              10
            )}</span>
            <span class="employee emp-time absent">${absent.checkout_time.substring(
              11,
              19
            )} </span>
            `;
        }
      });
    } else if (activityStatus.message == "Attendance Filter By Check in done") {
        activityStatus.data.forEach((checkedIn) => {
          console.log(checkedIn);
          html += `
          <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
          <span class="employee emp-name checkin">${checkedIn.fname}</span>
          <span class="employee emp-date checkin">${checkedIn.checkin_time.substring(
            0,
            10
          )}</span>
          <span class="employee emp-time checkin">${checkedIn.checkin_time.substring(
            11,
            19
          )} </span>
          `;
        });
      } else if (
        activityStatus.message == "Attendance Filter By Check out done"
      ) {
        activityStatus.data.forEach((checkedout) => {
          html += `
              <span class="employee emp-id onleave">${checkedout.emp_id}</span>
              <span class="employee emp-name onleave">${checkedout.fname}</span>
              <span class="employee emp-date onleave">${checkedout.checkout_time.substring(
                0,
                10
              )}</span>
              <span class="employee emp-time onleave">${checkedout.checkout_time.substring(
                11,
                19
              )} </span>
              `;
        });
      } else if (
        activityStatus.message == "Attendance Filter By Forget Check in done"
      ) {
        activityStatus.data.forEach((absent) => {
          if (absent == undefined) {
          } else {
            html += `
              <span class="employee emp-id absent">${absent.emp_id}</span>
              <span class="employee emp-name absent">${absent.fname}</span>
              <span class="employee emp-date absent">${absent.checkout_time.substring(
                0,
                10
              )}</span>
              <span class="employee emp-time absent">${absent.checkout_time.substring(
                11,
                19
              )} </span>
              `;
          }
        });
      } else {
      }
    document.getElementById("emp-list-attendance").innerHTML = html;
  });

/*---------------------------------Attendance Search By Employee Name------------------------ */
document.getElementById("searchByName").addEventListener("input", async (e) => {
  let str = '';
  str += e.target.value;
  console.log(str);  

  let formData = new FormData();
  formData.append("empName",str);

  const hrAttendanceSearchByName = await generalFetchPost('/hr/attendance/searchByName', formData);
  console.log(hrAttendanceSearchByName);

  
  let html = ``;
  if (hrAttendanceSearchByName.message == "") {
    html = `<h1>No data found</h1>`;
    document.getElementById("emp-list-attendance").innerHTML = html;
  } else if (hrAttendanceSearchByName.message == "data fetched") {
    html += ` <span class="header left-top">Employee id</span>
      <span class="header">Employee Name</span>
      <span class="header">Date</span>
      <span class="header right-top">Time</span>`;

      hrAttendanceSearchByName.data.checkInResult.forEach((checkedIn) => {
      html += `
      <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
      <span class="employee emp-name checkin">${checkedIn.fname}</span>
      <span class="employee emp-date checkin">${checkedIn.checkin_time.substring(
        0,
        10
      )}</span>
      <span class="employee emp-time checkin">${checkedIn.checkin_time.substring(
        11,
        19
      )} </span>
      `;
    });
    //   console.log(data.forgetCheckin);

    hrAttendanceSearchByName.data.forgetCheckin.forEach((checkedout) => {
      if (checkedout == undefined) {
      } else {
        html += `
          <span class="employee emp-id onleave">${checkedout.emp_id}</span>
          <span class="employee emp-name onleave">${checkedout.fname}</span>
          <span class="employee emp-date onleave">${checkedout.checkout_time.substring(
            0,
            10
          )}</span>
          <span class="employee emp-time onleave">${checkedout.checkout_time.substring(
            11,
            19
          )} </span>
          `;
      }
    });

    hrAttendanceSearchByName.data.leave_arr.forEach((absent) => {
      if (absent == undefined) {
      } else {
        html += `
          <span class="employee emp-id absent">${absent.emp_id}</span>
          <span class="employee emp-name absent">${absent.fname}</span>
          <span class="employee emp-date absent">${absent.checkout_time.substring(
            0,
            10
          )}</span>
          <span class="employee emp-time absent">${absent.checkout_time.substring(
            11,
            19
          )} </span>
          `;
      }
    });
  } 
  else{}
  document.getElementById("emp-list-attendance").innerHTML = html;

})


/*---------------------------------Attendance Filter By Date----------------------------------- */
document.getElementById("searchBydate").addEventListener("change", async (e) => {
  const date = document.getElementById('searchBydate').value 
  console.log(date);
  let formData = new FormData();
  formData.append("date",date);

  const hrAttendanceFilterByDate = await generalFetchPost('/hr/attendance/filterByDate', formData);
  console.log(hrAttendanceFilterByDate);

  
  let html = ``;
  if (hrAttendanceFilterByDate.message !== "data fetched") {
    html = `<h1>No data found</h1>`;
    document.getElementById("emp-list-attendance").innerHTML = html;
  } else if (hrAttendanceFilterByDate.message == "data fetched") {
    html += ` <span class="header left-top">Employee id</span>
      <span class="header">Employee Name</span>
      <span class="header">Date</span>
      <span class="header right-top">Time</span>`;

      hrAttendanceFilterByDate.data.checkInResult.forEach((checkedIn) => {
      html += `
      <span class="employee emp-id checkin">${checkedIn.emp_id}</span>
      <span class="employee emp-name checkin">${checkedIn.fname}</span>
      <span class="employee emp-date checkin">${checkedIn.checkin_time.substring(
        0,
        10
      )}</span>
      <span class="employee emp-time checkin">${checkedIn.checkin_time.substring(
        11,
        19
      )} </span>
      `;
    });
    //   console.log(data.forgetCheckin);

    hrAttendanceFilterByDate.data.forgetCheckin.forEach((checkedout) => {
      if (checkedout == undefined) {
      } else {
        html += `
          <span class="employee emp-id onleave">${checkedout.emp_id}</span>
          <span class="employee emp-name onleave">${checkedout.fname}</span>
          <span class="employee emp-date onleave">${checkedout.checkout_time.substring(
            0,
            10
          )}</span>
          <span class="employee emp-time onleave">${checkedout.checkout_time.substring(
            11,
            19
          )} </span>
          `;
      }
    });

    hrAttendanceFilterByDate.data.leave_arr.forEach((absent) => {
      if (absent == undefined) {
      } else {
        html += `
          <span class="employee emp-id absent">${absent.emp_id}</span>
          <span class="employee emp-name absent">${absent.fname}</span>
          <span class="employee emp-date absent">${absent.checkout_time.substring(
            0,
            10
          )}</span>
          <span class="employee emp-time absent">${absent.checkout_time.substring(
            11,
            19
          )} </span>
          `;
      }
    });
  } 
  else{}
  document.getElementById("emp-list-attendance").innerHTML = html;

})