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

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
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

window.onload = ()=>{

  const user_email = document.querySelector('.user-email');

  user_email.innerText = getCookie('email_id');

  const form_change_password = document.getElementById('change-password');
  
  form_change_password.addEventListener('submit', async function(e){
    e.preventDefault();
  
    const result = await generalFetchPost('/changePassword',new FormData(form_change_password));
  
    console.log(result);

    if(result.message == 'password changed successfully'){
      await generalFetch('/logOut');
      showMsg('Success', 'Password Changed Successfully');
      setTimeout(()=>{
        window.location.href = "/login";
      }, 2000);
    }
    else{
      showMsg('Error', result.message);
    }
  
  });
}