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
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("submit").addEventListener("click", addPass);
  async function addPass(e) {
    e.preventDefault();
  let formdata = new FormData(document.getElementById("setpass"));
    console.log(window.location.search)
    if(await generalFetchPost(`/resetPassword/${window.location.search}`,formdata)){

    window.location.href = "/login"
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

  }
})

function myFunction() {
  var x = document.getElementById("password");
  if (x.type === "password") {
    x.type = "text";
  } else {
    x.type = "password";
  }
}
