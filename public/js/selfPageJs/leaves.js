const page_title = document.getElementById('page-title');

page_title.innerText = 'Leaves';

// i_leaves.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_leaves.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');




document.addEventListener("DOMContentLoaded", async () => {
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("leave-main-div").classList.toggle("blured");
        document.getElementById("leave-form").style.display = "block"
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("leave-main-div").classList.toggle("blured");
        document.getElementById("leave-form").style.display = "none"
    })

    document.getElementById("submit").addEventListener("click", () => {
        const isHalfChecked = document.getElementById("form-leave").querySelector('input[name="is_half"]').checked;
        let formdata = new FormData(document.getElementById("form-leave"));
        formdata.append('half', isHalfChecked ? '1' : '0');
        console.log(formdata);

        generalFetchPost('/submitLeave', formdata)
        document.getElementById("leave-main-div").classList.toggle("blured");
        document.getElementById("leave-form").style.display = "none"
        getList()



    })




    await getList()

})

async function getList() {
    let data = await generalFetch("/getLeaves")
    console.log(data);


    generateListOfHtml(data)
}

function generateListOfHtml(data) {
    console.log(data);

    let html = ``;
    if (data.length == 0) {
        html += `No Leaves applied yet!`
        document.getElementById("leave-list-attendance").innerHTML = html;

    } else {
        html += `<span class="header left-top">Leave Type <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
    <span class="header">Date <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div></span>
    <span class="header right-top">Status</span>`

        data.forEach(leave => {
            html += `
    <span class="leave leave-type ">${leave.leave_type}</span>
    <span class="leave leave-date ">${leave.leave_date.substring(0, 10)}</span>
    <span class="leave leave-action "> `

            if (leave.status == "pending") {
                html += `            <p class="pending"> ${leave.status}</p>
`
            }
            if (leave.status == "approved") {
                html += `            <p class="approved"> ${leave.status}</p>
`
            }
            if (leave.status == "rejected") {
                html += `            <p class="rejected"> ${leave.status}</p>
`
            }
            if (leave.status == "wfh") {
                html += `            <p class="wfh"> ${leave.status}</p>
`
            }

            html += ` </span>`

        });

        document.getElementById("leave-list-attendance").innerHTML = html;
    }


}