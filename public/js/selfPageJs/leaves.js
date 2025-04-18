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


const picker = document.getElementById('date1');
picker.addEventListener('input', function(e){
  console.log("here");
  
  var day = new Date(this.value).getUTCDay();
  if([6,0].includes(day)){
    e.preventDefault();
    this.value = '';
    showMsg("","Not allowed to apply leave on weekends...!!!");
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("add_btn").addEventListener("click", async () => {
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "block";

    let data = await generalFetchNew("/wfh");
    
    if(data.data[0].allowed_wfh == 1){
      console.log("................................",data.data[0].allowed_wfh);
      
      const select = document.getElementById('leave_type')

      for(let i=0; i<select.options.length; i++){
        if(select.options[i].value == 'wfh'){
          select.remove(i);
          break;
        }
      }

      const option = document.createElement('option')
      option.value = 'wfh'
      option.text = 'wfh'

      select.appendChild(option);
    }

    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
    const today_date = current_date_time.split(',')[0];
  
    const leave_date = document.getElementById('date1');
  
    leave_date.setAttribute('min', yyyyMMdd(today_date));
  
    function yyyyMMdd(date){
      const temp_arr = date.split('/');
  
      return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
    }
  });



  document.getElementById("cancel").addEventListener("click", () => {
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "none";
  });

  document.getElementById("submit").addEventListener("click", async() => {
    const isHalfChecked = document
      .getElementById("form-leave")
      .querySelector('input[name="is_half"]').checked;
    let formdata = new FormData(document.getElementById("form-leave"));
   
    formdata.append("half", isHalfChecked ? "1" : "0");
    console.log(formdata);


  let result = await  generalFetchPost("/submitLeave", formdata);
  if(result.statusCode == 200){
    document.getElementById("form-leave").reset();
    showMsg("Leave","Leave Requsest sent sucessfully")
    document.getElementById("leave-main-div").classList.toggle("blured");
    document.getElementById("leave-form").style.display = "none";
    await getList();
  }else{
    showMsg("",result.message)
  }
  });
   getList();
  
});

async function getList() {
  let data = await generalFetchNew("/getLeaves");
  if(data == false){
    window.location.href = '../login'
  }
  console.log("all", data);

  generateListOfHtml(data);
}

function generateListOfHtml(data) {
  // console.log("inside fun", data.message); 

  let html = ``;
  if (data.message == "No Record Found") {
    html = `<h1>No Leaves found</h1>`;
    document.getElementById("leave-list-attendance").innerHTML = html;
  } else {
    html += `<span class="header left-top" id="leave_type_sorting" onclick='sortByLeavetype()'>Leave Type <div class="sorting"><i class="fa-solid fa-caret-up" id="up_leave"></i><i class="fa-solid fa-caret-down" id="down_leave"></i></div></span>
     <span class="header" id="date_sorting" onclick='sortByLeaveDate()'>Date <div class="sorting"><i class="fa-solid fa-caret-up" id="up_date"></i><i class="fa-solid fa-caret-down" id="down_date"></i></div></span>
     <span class="header">Reason</span><span class="header right-top">Status</span>`;

    data.data.forEach((leave) => {
      html += `  
    <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
    <span class="leave leave-date ">${leave.newLeave_date}</span>
    <span class="leave leave-reason ">${leave.leave_reason}</span>
    <span class="leave leave-action "> `;

      if (leave.status == "pending") {
        html += `           <div class="pending-div"> <p class="pending"> ${leave.status}</p>  <i id="cancel-${leave.id}" class="fa-solid fa-xmark cancel_leave"></i></div>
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
      if (leave.status == "canceled") {
        html += `            <p class="canceled"> ${leave.status}</p>
`;
      }

      html += ` </span>`;
    });
  }
  document.getElementById("leave-list-attendance").innerHTML = html;
  
  data.data.forEach((leave) => {
    if(leave.status == "pending"){
      document.getElementById(`cancel-${leave.id}`).addEventListener("click",async()=>{
        if(await is_confirm("Want To Cancel Leave ?")){
         const result = await getData("/cancel-leave",{leave_id:leave.id})
          console.log(result);
          if(result.statusCode === 500){
            showMsg("",result.message)
          }  else{
            showMsg("","Leave canceled")
          }
          await getList();  
        }
      })
    }
});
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
  generateListOfHtml(leaves);
  // let html = "";
  // if(leaves.message == 'No Leaves Found'){
  //   html = `<h1>No Leaves found</h1>`
  // }else{
  //     html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Reason</span><span class="header right-top">Status</span>`;
  //     leaves.data.forEach((leave) => {
  //       html += `
  //       <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
  //       <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
  //   <span class="leave leave-reason ">${leave.leave_reason}</span>
  //       <span class="leave leave-action "> `;
    
  //       if (leave.status == "pending") {
  //         html += `<p class="pending"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "approved") {
  //         html += `<p class="approved"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "rejected") {
  //         html += `<p class="rejected"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "wfh") {
  //         html += `<p class="wfh"> ${leave.status}</p>`;
  //       }
    
  //       html += ` </span>`;
  //     });
  // }

  // document.getElementById("leave-list-attendance").innerHTML = html;
});

/*----------------------------------Search By Duration Type--------------------------------------- */
document.getElementById("duration").addEventListener("change", async (e) => {
  let durationType = document.getElementById("duration").value;
  console.log(durationType);

  const formData = new FormData();
  formData.append("durationType", durationType);
  console.log("Form data", formData);

  const duration = await generalFetchPost(
    "/leave/filter-leave-duration",
    formData
  );

  console.log(duration);
  generateListOfHtml(duration);
  // let html = "";
  // if(duration.message == 'No Records Found.'){
  //   html = `<h1>No Leaves found</h1>`
  // }else{
  //     html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Reason</span><span class="header right-top">Status</span>`;
  //     duration.data.forEach((leave) => {
  //       html += `
  //       <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
  //       <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
  //       <span class="leave leave-reason ">${leave.leave_reason}</span>
  //       <span class="leave leave-action "> `;
    
  //       if (leave.status == "pending") {
  //         html += `<p class="pending"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "approved") {
  //         html += `<p class="approved"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "rejected") {
  //         html += `<p class="rejected"> ${leave.status}</p>`;
  //       }
  //       if (leave.status == "wfh") {
  //         html += `<p class="wfh"> ${leave.status}</p>`;
  //       }
    
  //       html += `</span>`;
  //     });
  // }

  // document.getElementById("leave-list-attendance").innerHTML = html;
});

/*----------------------------------Search By Leave Status--------------------------------------- */
document.getElementById("status").addEventListener("change", async (e) => {
  let statusType = document.getElementById("status").value;
  console.log(statusType);

  const formData = new FormData();
  formData.append("leaveStatus", statusType);
  console.log("Form data", formData);

  const status = await generalFetchPost("/leave/filter-leave-status", formData);

  console.log(status);
  generateListOfHtml(status);
});

/*----------------------------------Sorting By Leave Type--------------------------------------- */
let count = 0;
const sortByLeavetype = async () => {
  count++;
  if (count % 2 == 0) {
    console.log(count);
    document
      .getElementById("leave_type_sorting")
      .setAttribute("id", "leave_type_desc");
    var inputFlag = document
      .getElementById("leave_type_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_leave").style.color = "var(--l-black)";
    document.getElementById("down_leave").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(count);
    var inputFlag = document
      .getElementById("leave_type_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_leave").style.color = "var(--l-black)";
    document.getElementById("up_leave").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const leaveSortByLeavetype = await generalFetchPost(
    "/leave/filter-leaveType-sorting",
    formData
  );
  console.log(leaveSortByLeavetype);
  generateListOfHtml(leaveSortByLeavetype);
};

/*----------------------------------Sorting By Leave Date--------------------------------------- */
let countDate = 0;
const sortByLeaveDate = async () => {
  countDate++;
  if (countDate % 2 == 0) {
    console.log(countDate);
    document
      .getElementById("date_sorting")
      .setAttribute("id", "date_desc");
    var inputFlag = document
      .getElementById("date_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_date").style.color = "var(--l-black)";
    document.getElementById("down_date").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(countDate);
    var inputFlag = document
      .getElementById("date_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_date").style.color = "var(--l-black)";
    document.getElementById("up_date").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const leaveSortByLeaveDate = await generalFetchPost(
    "/leave/filter-date-sorting",
    formData
  );
  console.log(leaveSortByLeaveDate);
  generateListOfHtml(leaveSortByLeaveDate);
};
  //   let statusType = document.getElementById('status').value
  //   console.log(statusType);
  
  //   const formData = new FormData();
  //   formData.append("leaveStatus", statusType);
  //   console.log("Form data", formData);
  
  //   const status = await generalFetchPost("/leave/filter-leave-status", formData);
  
  //   console.log(status);
  //   let html = "";
  //   if(status.message == 'Record Not Found'){
  //       html = `<h1>No Leaves found</h1>`
  // }else{
  //     html += `<span class="header left-top">Leave Type<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Date<div class="sorting"><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
  //       <span class="header">Reason</span><span class="header right-top">Status</span>`;
  //       status.data.forEach((leave) => {
  //         html += `
  //         <span class="leave leave-type ">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
  //         <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
  //         <span class="leave leave-reason ">${leave.leave_reason}</span>
  //         <span class="leave leave-action "> `;
      
  //         if (leave.status == "pending") {
  //           html += `<p class="pending"> ${leave.status}</p>`;
  //         }
  //         if (leave.status == "approved") {
  //           html += `<p class="approved"> ${leave.status}</p>`;
  //         }
  //         if (leave.status == "rejected") {
  //           html += `<p class="rejected"> ${leave.status}</p>`;
  //         }
  //         if (leave.status == "wfh") {
  //           html += `<p class="wfh"> ${leave.status}</p>`;
  //         }
      
  //         html += `</span>`;
  //       });
      
  //   }
  //   document.getElementById("leave-list-attendance").innerHTML = html;
  // });