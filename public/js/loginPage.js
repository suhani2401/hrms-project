document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("submit")
        .addEventListener("click", async (event) => {
            event.preventDefault()
            let formdata = new FormData(document.getElementById("logindata"));
            // console.log(window.location.search)
            console.log();

            let data = await generalFetchPost(`/validateLogin`, formdata)
            // console.log(data.data[0].emp_id);
            // console.log(data.data[0].emp_id.indexOf('Hr'));
            
            if(data.data.success == true){
                showMsg("",data.message)
                setTimeout(()=>{

                    window.location.href = "/emp/dashboard";
                },2000)

            }
            else{
                showMsg(null,data.message)
            }

            if(data.data[0].emp_id.indexOf('Hr') != -1 || data.data[0].emp_id.indexOf('Hr') != -1){
                window.location.href = "/manager/dashboard"
            }else{
                window.location.href = "/emp/dashboard"
            }

            // }
            // const response = await generalFetchPost(`/validateLogin`, formdata)




        });

})


document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        document.getElementById("sidebar").classList.add("show")
        document.getElementById("loginFORM").classList.add("show")
    }, 500)
})

function showPassword() {
    var pass = document.getElementById("pass");
    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}
