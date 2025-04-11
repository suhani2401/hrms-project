document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("submit")
        .addEventListener("click", async (event) => {
            event.preventDefault()
            let formdata = new FormData(document.getElementById("logindata"));
            // console.log(window.location.search)
            console.log();

            await generalFetchPost(`/validateLogin`, formdata)


            window.location.href = "/emp/dashboard"

            // }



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
