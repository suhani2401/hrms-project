document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("submit")
        .addEventListener("click", async (event) => {
            event.preventDefault()
            let formdata = new FormData(document.getElementById("logindata"));
            // console.log(window.location.search)
            console.log();

            const response = await generalFetchPost(`/validateLogin`, formdata)

            if(response.data.success == true){
                window.location.href = "/emp/dashboard";
            }
            else{
                showMsg(title=null,response.message)
            }



        });

})


document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        document.getElementById("sidebar").classList.add("show")
        document.getElementById("loginFORM").classList.add("show")
    }, 500)
})

function myFunction() {
    var x = document.getElementById("pass");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}
