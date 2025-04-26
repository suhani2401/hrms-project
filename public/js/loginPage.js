document.addEventListener("DOMContentLoaded", () => {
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
        // console.log(document.cookies);
    }, 1000);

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

            if (data.data.success == true) {
                showMsg("", data.message)
                setTimeout(() => {

                    window.location.href = "/emp/dashboard";
                }, 2000)

            }
            else {
                showMsg(null, data.message)
            }

            if (data.data[0].emp_id.indexOf('Hr') != -1 || data.data[0].emp_id.indexOf('Hr') != -1) {
                window.location.href = "/manager/dashboard"
            } else {
                window.location.href = "/emp/dashboard"
            }

            // }
            // const response = await generalFetchPost(`/validateLogin`, formdata)




        });

        document
        .addEventListener("keypress", async (event) => {
            
            if(event.key=="Enter"){
                console.log("enter key pressed...");
                // event.preventDefault()
            
            let formdata = new FormData(document.getElementById("logindata"));
            // console.log(window.location.search)
            console.log();

            let data = await generalFetchPost(`/validateLogin`, formdata)
            // console.log(data.data[0].emp_id);
            // console.log(data.data[0].emp_id.indexOf('Hr'));

            if (data.data.success == true) {
                showMsg("", data.message)
                setTimeout(() => {

                    window.location.href = "/emp/dashboard";
                }, 2000)

            }
            else {
                showMsg(null, data.message)
            }

            if (data.data[0].emp_id.indexOf('Hr') != -1 || data.data[0].emp_id.indexOf('Hr') != -1) {
                window.location.href = "/manager/dashboard"
            } else {
                window.location.href = "/emp/dashboard"
            }

            // }
            // const response = await generalFetchPost(`/validateLogin`, formdata)


        }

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
