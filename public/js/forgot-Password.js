document.addEventListener("DOMContentLoaded",()=>{
    document.getElementById("sendMail").addEventListener("click",async()=>{
        const mail = document.getElementById("email").value;
        console.log(mail);
        
        const data = await getData('/forget_password',{mail})
        console.log(data);
        setTimeout(()=>{
            location.href = "/login";
        },2000)
        
        document.getElementById("checkmsg").innerHTML = data.message
    })
})