
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("basicdetail").click();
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
})
document.addEventListener("DOMContentLoaded",()=>{
    document.getElementById("loginbtn").addEventListener("click",()=>{
        window.location.href = "/login";
    })
})

async function sendData() {

    const data = new FormData(document.getElementById("candidateDetails"));
    console.log(data);

    const response = await fetch("/sendData", {
        method: "post",
        body: data,
    });

    const result = await response.json();
    console.log(result);

    document.getElementById("basicdetail").click();
   if(result.statusCode == 500){
    console.log("here");
    
    showMsg("",result.message)                                                                                                                                                                                                                                 
   }else{
       showMsg("Registered","Thank you for Registration We will get back to you")
       document.getElementById("candidateDetails").reset();
   }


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
        <input type="text" name="from_date[]" placeholder="From" id="from">
        <input type="text" name="to_date[]" placeholder="To" id="c">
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

