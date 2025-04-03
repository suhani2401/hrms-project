document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("submit")
        .addEventListener("click", async (event) => {
            event.preventDefault()
            const email = document.getElementById("email").value;
            const password = document.getElementById("pass").value;
            // console.log(email)
            try {
                const response = await fetch("/login-handle", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ password: password, email: email }),
                });
                const result = await response.json();
                console.log(result);
                window.location.href = "/emp/dashboard";
            } catch (error) {
                console.log(error);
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
