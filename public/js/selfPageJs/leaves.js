const page_title = document.getElementById("page-title");

page_title.innerText = "Leaves";

// i_leaves.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_leaves.classList.add("active-nav-item");
nav_attendance.classList.remove("active-nav-item");
nav_hotline.classList.remove("active-nav-item");
nav_dashboard.classList.remove("active-nav-item");
nav_expense_claims.classList.remove("active-nav-item");

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("add_btn").addEventListener("click", () => {
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "block";
  });
  document.getElementById("cancel").addEventListener("click", () => {
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "none";
  });

  document.getElementById("submit").addEventListener("click", () => {
    const isHalfChecked = document
      .getElementById("form-leave")
      .querySelector('input[name="is_half"]').checked;
    let formdata = new FormData(document.getElementById("form-leave"));
    formdata.append("half", isHalfChecked ? "1" : "0");
    console.log(formdata);

    generalFetchPost("/submitLeave", formdata);
    showMsg("Leave","Leave Requsest sent sucessfully")
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "none";
    getList();
  });

  await getList();
});

async function getList() {
  let data = await generalFetch("/getLeaves");
  console.log(data);

  generateListOfHtml(data);
}

function generateListOfHtml(data) {
    console.log(data);

    let html = ``;
    if (data.length == 0) {
        html += `<h1>No Leaves applied</h1>`
        document.getElementById("leave-list-attendance").innerHTML = html;

    } else {
        html += `<span class="header left-top">Leave Type <div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
    <span class="header">Date <div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
    <span class="header">Reason</span><span class="header right-top">Status</span>`

    data.forEach((leave) => {
      html += `
    <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
    <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
    <span class="leave leave-reason ">${leave.leave_reason}</span>
    <span class="leave leave-action "> `;

      if (leave.status == "pending") {
        html += `            <p class="pending"> ${leave.status}</p>
`;
      }
      if (leave.status == "approved") {
        html += `            <p class="approved"> ${leave.status}</p>
`;
      }
      if (leave.status == "rejected") {
        html += `            <p class="rejected"> ${leave.status}</p>
`;
      }
      if (leave.status == "wfh") {
        html += `            <p class="wfh"> ${leave.status}</p>
`;
      }

      html += ` </span>`;
    });

    document.getElementById("leave-list-attendance").innerHTML = html;
  }
}

/*----------------------------------Search By Leave Type--------------------------------------- */
document.getElementById("searchbox").addEventListener("input", async (e) => {
  let str = "";
  str += e.target.value;
  console.log(str);

  const formData = new FormData();
  formData.append("leave_type", str);
  console.log("Form data", formData);

  const leaves = await generalFetchPost("/leave/filter-leave-type", formData);

  console.log(leaves);
  let html = "";
  if(leaves.message == 'No Leaves Found'){
    html = `<h1>No Leaves applied</h1>`
  }else{
      html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Reason</span><span class="header right-top">Status</span>`;
      leaves.data.forEach((leave) => {
        html += `
        <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
        <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
    <span class="leave leave-reason ">${leave.leave_reason}</span>
        <span class="leave leave-action "> `;
    
        if (leave.status == "pending") {
          html += `<p class="pending"> ${leave.status}</p>`;
        }
        if (leave.status == "approved") {
          html += `<p class="approved"> ${leave.status}</p>`;
        }
        if (leave.status == "rejected") {
          html += `<p class="rejected"> ${leave.status}</p>`;
        }
        if (leave.status == "wfh") {
          html += `<p class="wfh"> ${leave.status}</p>`;
        }
    
        html += ` </span>`;
      });
  }

  document.getElementById("leave-list-attendance").innerHTML = html;
});

/*----------------------------------Search By Duration Type--------------------------------------- */
document.getElementById("duration").addEventListener("change", async (e) => {
  let durationType = document.getElementById('duration').value
  console.log(durationType);

  const formData = new FormData();
  formData.append("durationType", durationType);
  console.log("Form data", formData);

  const duration = await generalFetchPost("/leave/filter-leave-duration", formData);

  console.log(duration);
  let html = "";
  if(duration.message == 'No Records Found.'){
    html = `<h1>No Leaves applied</h1>`
  }else{
      html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Reason</span><span class="header right-top">Status</span>`;
      duration.data.forEach((leave) => {
        html += `
        <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
        <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
        <span class="leave leave-reason ">${leave.leave_reason}</span>
        <span class="leave leave-action "> `;
    
        if (leave.status == "pending") {
          html += `<p class="pending"> ${leave.status}</p>`;
        }
        if (leave.status == "approved") {
          html += `<p class="approved"> ${leave.status}</p>`;
        }
        if (leave.status == "rejected") {
          html += `<p class="rejected"> ${leave.status}</p>`;
        }
        if (leave.status == "wfh") {
          html += `<p class="wfh"> ${leave.status}</p>`;
        }
    
        html += `</span>`;
      });
  }

  document.getElementById("leave-list-attendance").innerHTML = html;
});

/*----------------------------------Search By Leave Status--------------------------------------- */
document.getElementById("status").addEventListener("change", async (e) => {
    let statusType = document.getElementById('status').value
    console.log(statusType);
  
    const formData = new FormData();
    formData.append("leaveStatus", statusType);
    console.log("Form data", formData);
  
    const status = await generalFetchPost("/leave/filter-leave-status", formData);
  
    console.log(status);
    let html = "";
    if(status.message == 'Record Not Found'){
        html = `<h1>No Leaves applied</h1>`
  }else{
      html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
        <span class="header">Reason</span><span class="header right-top">Status</span>`;
        status.data.forEach((leave) => {
          html += `
          <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
          <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
          <span class="leave leave-reason ">${leave.leave_reason}</span>
          <span class="leave leave-action "> `;
      
          if (leave.status == "pending") {
            html += `<p class="pending"> ${leave.status}</p>`;
          }
          if (leave.status == "approved") {
            html += `<p class="approved"> ${leave.status}</p>`;
          }
          if (leave.status == "rejected") {
            html += `<p class="rejected"> ${leave.status}</p>`;
          }
          if (leave.status == "wfh") {
            html += `<p class="wfh"> ${leave.status}</p>`;
          }
      
          html += `</span>`;
        });
      
    }
    document.getElementById("leave-list-attendance").innerHTML = html;
  });