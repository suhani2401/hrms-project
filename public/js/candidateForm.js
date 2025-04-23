
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("basicdetail").click();


        function getCookie(cname) {
            let name = cname + "=";
            let decodedCookie = decodeURIComponent(document.cookie);
            let ca = decodedCookie.split(';');
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) == ' ') {
                    c = c.substring(1);
                }
                if (c.indexOf(name) == 0) {
                    return c.substring(name.length, c.length);
                }
            }
            return "";
        }
        
        setInterval(() => {
            let token = getCookie("token");
            if (token) {
                location.href = "/emp/dashboard"
            }
            console.log(document.cookies);
        }, 1000);

    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
    let today_date = current_date_time.split(',')[0];

    const year_validation_date = today_date.replace(today_date.slice(-4), parseInt(today_date.slice(-4) - 18).toString());
  
    const dob_date = document.getElementById('dob');
  
    dob_date.setAttribute('max', yyyyMMdd(year_validation_date));
  
    function yyyyMMdd(date){
      const temp_arr = date.split('/');
  
      return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
    }

    

    let fileInput = document.getElementById("resume-file");
// console.log(fileInput);

      fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];
        console.log(file);

        const reader = new FileReader();

        reader.readAsDataURL(file);
        reader.onload = function (e) {
            document.getElementById('label-resume').innerHTML = '<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;';
            document.getElementById("filename").innerHTML = `${file.name} uploaded`;
        };
      });

      document.getElementById("loginbtn").addEventListener("click",()=>{
          window.location.href = "/login";
      })

    //   const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
    // const today_date = current_date_time.split(',')[0];
  
    const work_ex_from_date = document.getElementById('from');
  
    work_ex_from_date.setAttribute('max', yyyyMMdd(today_date));
  
    const work_ex_to_date = document.getElementById('to');
  
    work_ex_to_date.setAttribute('max', yyyyMMdd(today_date));
  
    function yyyyMMdd(date){
      const temp_arr = date.split('/');
  
      return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
    }
})
// document.addEventListener("DOMContentLoaded",()=>{
// })

async function sendData() {

    loader();
    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
      
    const today_date = current_date_time.split(',')[0];

    let birth_year_err;
    
    document.querySelectorAll('.passing-year').forEach(elem=>{
        if(elem.value > today_date.split('/')[2]){
            birth_year_err = "Invalid Passing Year";
        }
    });

    if(!birth_year_err){
        const data = new FormData(document.getElementById("candidateDetails"));
        console.log(data);
    
        const response = await fetch("/sendData", {
            method: "post",
            body: data,
        });
    
        const result = await response.json();
        console.log(result);
    
        if(result.statusCode != 200){
            //console.log("here");
            
            showMsg("",result.message)                                                                                                                                                                                                                                 
        }else{
            showMsg("Registered","Thank you for Registration We will get back to you")
            document.getElementById("basicdetail").click();
           document.getElementById("candidateDetails").reset();
       }
    }
    else{
        showMsg('', birth_year_err);
    }
    setTimeout(async ()=>{
        if(document.contains(document.getElementById('loader'))){
            document.body.removeChild(document.getElementById('loader'));
        }
    }, 2000);



}



function openTab(evt, tabname) {
    evt.preventDefault();
    var i, tabcontent, tablinks;

    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
        tablinks[i].style.borderBottom = "";
    }

    const activeTab = document.getElementById(tabname);
    console.log(activeTab);
    
    activeTab.style.display = "block";
    activeTab.style.animation = "fadeEffect 0.5s ease-in-out";

    let activeTabButton;
    if (tabname === "basicdetails") {
        activeTabButton = document.getElementById("basicdetail");
    } else if (tabname === "educationContainer") {
        activeTabButton = document.getElementById("education");
    } else if (tabname === "workContainer") {
        activeTabButton = document.getElementById("workexp");
        document.getElementById("submitbtn").addEventListener("click", sendData);
    }

    if (activeTabButton) {
        activeTabButton.classList.add("active");
        activeTabButton.style.animation = "fadeEffect 0.5s ease-in-out";
    }
}

function addEducation() {
    const educationContainer = document.getElementById('edudiv');
    const newEducation = `
    <div class="dynamic-field">
        <input type="text" name="qualification[]" placeholder="Qualification" required>
        <input type="text" name="board[]" placeholder="Board/university" required>
        <input type="text" name="passing_year[]" placeholder="Passing Year" required>
        <input type="text" name="percentage[]" placeholder="Percentage" required>
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: black;"></i></button>
    </div>`;
    educationContainer.insertAdjacentHTML('beforeend', newEducation);
}

function removeField(button) {
    const fieldContainer = button.parentElement;
    fieldContainer.remove();
}

function addWorkExperience() {
    const workContainer = document.getElementById('workdiv');
    const newWork = `
    <div class="dynamic-field">
        <input type="text" name="company_name[]" id="companyname" placeholder="Company Name" required>
        <input type="date" name="from_date[]" placeholder="From" id="from">
        <input type="date" name="to_date[]" placeholder="To" id="c">
        <input type="text" name="designation[]" placeholder="Designation" id="designation">
        <button type="button" class="remove-button" onclick="removeField(this)"><i class="fa-solid fa-minus" style="color: black;"></i></button>
    </div>`;
    workContainer.insertAdjacentHTML('beforeend', newWork);
}

// document.getElementById("companyname").addEventListener("change",()=>{
    
//     if(document.getElementById("companyname")!= ""){
//         // console.log("here");
//         document.getElementById("companyname").setAttribute("required","");
//         document.getElementById("from").setAttribute("required","");
//         document.getElementById("to").setAttribute("required","");
//         document.getElementById("designation").setAttribute("required","");
//     }
// })