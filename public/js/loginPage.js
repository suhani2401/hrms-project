document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("submit")
        .addEventListener("click", async (event) => {
            event.preventDefault()
            let formdata = new FormData(document.getElementById("logindata"));
            // console.log(window.location.search)
            console.log();
            
            generalFetchPost(`/validateLogin`,formdata)

                window.location.href = "/emp/dashboard"
            

            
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
