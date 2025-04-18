function check() {
  if (
    document.getElementById("password").value ==
    document.getElementById("confirm_password").value
  ) {
    document.getElementById("submit").disabled = false;
    document.getElementById("message").style.color = "green";
    document.getElementById("message").innerHTML = "matching";
  } else {
    document.getElementById("submit").disabled = true;
    document.getElementById("message").style.color = "red";
    document.getElementById("message").innerHTML = "not matching";
  }
};
const token = localStorage.getItem("token");
// console.log(token);
document.addEventListener("DOMContentLoaded", async () => {
  // let result = await generalFetch('/set-password');
  // if (result == false) {
  //   showMsg("Link is expired...")
  // } else {

    const user_email = document.querySelector('.user-email');
  console.log(window.location.search);
  
    user_email.innerText = window.location.search.split("/")[0].slice(7);

    document.getElementById("submit").addEventListener("click", addPass);
    async function addPass(e) {
      e.preventDefault();
      let formdata = new FormData(document.getElementById("setpass"));
      console.log(window.location.search)
     let data = await generalFetchPost(`/resetPassword/${window.location.search}`, formdata);
     console.log(data);
     
     console.log("here");
     
      if(data.statusCode === 400 || data.statusCode === 500){
        showMsg("",data.message);
      }else{
        showMsg("","Password set successfully...")

        setTimeout(()=>{
          window.location.href = "/login"
        },1000)
      }
    }





    //   e.preventDefault();
    //   let password = document.getElementById("password").value;

    //   const id = localStorage.getItem("tempId");
    //   const response = await fetch("/setPass", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //     body: JSON.stringify({ password: password }),
    //   });
    //   const result = await response.json();
    //   console.log(result);

//  }
})

function showPassword() {
  var password = document.getElementById("password");
  var confirm_password = document.getElementById("confirm_password");
  var old_password = document?.getElementById("old_password");
  if (password.type === "password") {
    password.type = "text";
    confirm_password.type = "text";
    old_password ? old_password.type = "text" : '';
  } else {
    password.type = "password";
    confirm_password.type = "password";
    old_password ? old_password.type = "password" : '';
  }
}