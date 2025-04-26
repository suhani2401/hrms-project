const page_title = document.getElementById("page-title");

page_title.innerText = "Hotline";

// i_hotline.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_hotline.classList.add("active-nav-item");
nav_attendance.classList.remove("active-nav-item");
nav_dashboard.classList.remove("active-nav-item");
nav_leaves.classList.remove("active-nav-item");
nav_expense_claims.classList.remove("active-nav-item");

var department = document.getElementById("department");
department.classList.add('statusCard')
var designation = document.getElementById("designation");
designation.classList.add('statusCard')
var s_name = document.getElementById("name");
var refresh = document.getElementById("refresh");
refresh.classList.add('statusCard')

const generateHTML = (data) => {
  const card = document.getElementById("hotline-cards-list");

  // console.log(data);
  const card_data = data.allUserData ? data.allUserData : data.data;

  card.innerHTML = ``;

  // console.log(card_data[2].cur_status);
  let i = 0;
  card_data.forEach((ele) => {
    const profile = (ele.profile_pic == '-' || ele.profile_pic == null) ? "/uploads/image.png" : ele.profile_pic ;

    card.innerHTML += `<div class="hotline-card" id="hotline-${ele.user_id}">
                                <span class="status" id="${
                                  ele.cur_status
                                }${i}"></span>
                                <img src="${
      profile}" alt="">
                                <div class="personal-info">
                                <span class="department">${ele.dept}</span>
                                <span class="name">${ele.fname} ${ele.lname}</span>
                                <span class="designation">${
                                  ele.designation
                                }</span></div>
                            </div>`;
    const id = document
      .getElementById(`${ele.cur_status}${i}`)
      .getAttribute("id", `${ele.cur_status}${i}`);
    // console.log(id);

    if (id.includes("Offline")) {
      document.getElementById(`${id}`).innerHTML =
        '<i class="fa-solid fa-circle" id="circle" style="color: var(--l-black); font-size: 0.8em;"></i>';
      document.getElementById(`${id}`).innerHTML += "Offline";
    } else if (id.includes("OnBreak")) {
      document.getElementById(`${id}`).innerHTML =
        '<i class="fa-solid fa-circle" id="circle" style="color: var(--blue); font-size: 0.8em;"></i>';
      document.getElementById(`${id}`).innerHTML += "OnBreak";
    } else if (id.includes("OnLeave")) {
      document.getElementById(`${id}`).innerHTML =
        '<i class="fa-solid fa-circle" id="circle" style="color: var(--red); font-size: 0.8em;"></i>';
      document.getElementById(`${id}`).innerHTML += "OnLeave";
    } else {
      document.getElementById(`${id}`).innerHTML =
        '<i class="fa-solid fa-circle" id="circle" style="color: var(--green); font-size: 0.8em;"></i>';
      document.getElementById(`${id}`).innerHTML += "Online";
    }
    i++;
  });
  card_data.forEach((ele) => {
    // console.log("hello...");
    document
      .getElementById(`hotline-${ele.user_id}`)
      .addEventListener("click", function () {
        window.location.href = `./emp-profile?user_id=${ele.user_id}`;
        // console.log(ele.user_id);
      });
  });
};

document.addEventListener("DOMContentLoaded", myfun2);

async function myfun2() {
  s_name.value = "";
  department.value = "";
  designation.value = "";
  document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
  {
    elem.style.filter = 'blur(3px)';
    elem.style.pointerEvents = 'none';
    elem.style.userSelect = 'none';
  });
  loader();
  setTimeout(async() => {
    const result = await generalFetch("/hotline");
    console.log(".......................................", result);
    if (result == false)
    {
      window.location.href = '../login';
    }
    if (result)
    {
      document.getElementById('hotline-emp-status-tab').style.display = 'flex';
      document.getElementById('loader').remove();
      document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
      {
        elem.style.filter = 'blur(0)';
        elem.style.pointerEvents = 'initial';
        elem.style.userSelect = 'initial';
      });
      

      const tab = document.getElementById("hotline-emp-status-tab");
      tab.innerHTML = `<div class="online" onclick = "curStatus('Online')" id ="Online">
                        <div class="status-img">
                            <i class="fa-solid fa-users"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Online</span>
                            <span class="status-count">${result.online_length}</span>
                        </div>
                    </div>
                    <div class="on-break" onclick = "curStatus('onBreak')" id = "onBreak">
                        <div class="status-img">
                            <i class="fa-solid fa-mug-hot"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Break</span>
                            <span class="status-count">${result.onBreak_length}</span>
                        </div>
                    </div>
                    <div class="on-wfh" onclick = "curStatus('OnWFH')" id = "OnWFH">
                        <div class="status-img">
                            <i class="fa-solid fa-house-laptop"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On WFH</span>
                            <span class="status-count">${result.onWFH_length}</span>
                        </div>
                    </div>
                    <div class="offline" onclick = "curStatus('offline')" id = "offline">
                        <div class="status-img">
                            <i class="fa-solid fa-door-open"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Offline</span>
                            <span class="status-count">${result.offline_length}</span>
                        </div>
                    </div>
                    <div class="on-leave" onclick = "curStatus('onLeave')" id = "onLeave">
                        <div class="status-img">
                            <i class="fa-solid fa-person-walking-arrow-right"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Leave</span>
                            <span class="status-count">${result.onLeave_length}</span>
                        </div>
                    </div>`;
      document.getElementById("Online").classList.add("selected_card");

      document.getElementById('Online').classList.add("statusCard")
      document.getElementById('onLeave').classList.add("statusCard")
      document.getElementById('offline').classList.add("statusCard")
      document.getElementById('OnWFH').classList.add("statusCard")
      document.getElementById('onBreak').classList.add("statusCard")
      generateHTML(result);
    }

  }, 2500);

  // Function to fetch and display data

  
  // if(result == false){
  //   window.location.href = '../login';
  // }
}

async function curStatus(c_status) {
  const array1 = ["Online", "onBreak", "OnWFH", "offline", "onLeave"];

  array1.forEach((ele) => {
    document.getElementById(ele).classList.remove("selected_card");
  });

  document.getElementById(c_status).classList.add("selected_card");

  // console.log('status is',c_status);

  const result = await getData("/status", { c_status: c_status });
  if(result.statusCode == 400){
    window.location.href = '../login';
}
  // console.log('status result', result);

  generateHTML(result);
}

async function myfun() {
  const array1 = ["Online", "onBreak", "OnWFH", "offline", "onLeave"];

  array1.forEach((ele) => {
    document.getElementById(ele).classList.remove("selected_card");
  });

  const dept = document.getElementById("department").value;
  const designation = document.getElementById("designation").value;
  const name = document.getElementById("name")
    ? document.getElementById("name").value
    : "";

  // console.log(name);

  const result = await getData("/search_by_dept", { dept, designation, name });
  if(result.statusCode == 400){
    window.location.href = '../login';
}

  // console.log('search result', result);

  generateHTML(result);
}

department.addEventListener("change", myfun);
// department.addEventListener('click',myfun);
// document.getElementById('dept').addEventListener('click',myfun)
designation.addEventListener("change", myfun);
s_name.addEventListener("keyup", myfun);
refresh.addEventListener("click", () =>
{
   s_name.value = "";
  department.value = "";
  designation.value = "";
  document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
  {
    elem.style.filter = 'blur(3px)';
    elem.style.pointerEvents = 'none';
    elem.style.userSelect = 'none';
  });
  loader();
  setTimeout(async() => {
    const result = await generalFetch("/hotline");
    console.log(".......................................", result);
    if (result == false)
    {
      window.location.href = '../login';
    }
    if (result)
    {
      console.log(document.getElementById('loader'));
      document.getElementById('hotline-emp-status-tab').style.display = 'flex';
      document.getElementById('loader').remove();
      console.log(document.getElementById('loader'));

      document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
      {
        elem.style.filter = 'blur(0)';
        elem.style.pointerEvents = 'initial';
        elem.style.userSelect = 'initial';
      });
      

      const tab = document.getElementById("hotline-emp-status-tab");
      tab.innerHTML = `<div class="online" onclick = "curStatus('Online')" id ="Online">
                        <div class="status-img">
                            <i class="fa-solid fa-users"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Online</span>
                            <span class="status-count">${result.online_length}</span>
                        </div>
                    </div>
                    <div class="on-break" onclick = "curStatus('onBreak')" id = "onBreak">
                        <div class="status-img">
                            <i class="fa-solid fa-mug-hot"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Break</span>
                            <span class="status-count">${result.onBreak_length}</span>
                        </div>
                    </div>
                    <div class="on-wfh" onclick = "curStatus('OnWFH')" id = "OnWFH">
                        <div class="status-img">
                            <i class="fa-solid fa-house-laptop"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On WFH</span>
                            <span class="status-count">${result.onWFH_length}</span>
                        </div>
                    </div>
                    <div class="offline" onclick = "curStatus('offline')" id = "offline">
                        <div class="status-img">
                            <i class="fa-solid fa-door-open"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Offline</span>
                            <span class="status-count">${result.offline_length}</span>
                        </div>
                    </div>
                    <div class="on-leave" onclick = "curStatus('onLeave')" id = "onLeave">
                        <div class="status-img">
                            <i class="fa-solid fa-person-walking-arrow-right"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Leave</span>
                            <span class="status-count">${result.onLeave_length}</span>
                        </div>
                    </div>`;
      document.getElementById("Online").classList.add("selected_card");

      document.getElementById('Online').classList.add("statusCard")
      document.getElementById('onLeave').classList.add("statusCard")
      document.getElementById('offline').classList.add("statusCard")
      document.getElementById('OnWFH').classList.add("statusCard")
      document.getElementById('onBreak').classList.add("statusCard")
      generateHTML(result);
    }

  }, 2500);
});
