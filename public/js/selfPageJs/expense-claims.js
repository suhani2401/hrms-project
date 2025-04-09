const page_title = document.getElementById('page-title');

page_title.innerText = 'Expense Claims';

// i_expense_claims.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');

nav_expense_claims.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');

document.addEventListener("DOMContentLoaded", async () => {
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("dashboard-main").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("dashboard-main").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "none   ";
    })
    let fileInput = document.getElementById("bill");
    // console.log(fileInput);

    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];
        console.log(file);

        const reader = new FileReader();

        reader.readAsDataURL(file);
        reader.onload = function (e) {
            document.getElementById('bill-label').innerHTML = '<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;';
            document.getElementById("filename").innerHTML = `${file.name} uploaded`;
        };
    });



    document.getElementById("submit").addEventListener("click", () => {
        let formdata = new FormData(document.getElementById("expenses-claim-form"));
        console.log(formdata);

        generalFetchPost('/submitExpense', formdata)
        document.getElementById("dashboard-main").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "none";
        getList();

    })
    await getList();
})

async function getList() {
    console.log("exp");
    let data = await generalFetch("/getExpense")
    console.log(data);
    generateListOfHtml(data)
}

function generateListOfHtml(data) {
    let html = ``;
    if (data.length == 0) {
        html += `<h1>No Expense Claims Yet!!</h1>`
        document.getElementById("list-applicant").innerHTML = html;
    } else {
        html += ` <span class="header left-top">
        Title <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div>
    </span>
    <span class="header">
        Category <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div>
    </span>
    <span class="header">
        Ammount <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div>
    </span>
    <span class="header">
        Bill Date <div><i class="fa-solid fa-caret-up"></i><i class="fa-solid fa-caret-down"></i></div>
    </span>
    <span class="header right-top">
        Status
    </span>`

        data.forEach(expense => {
            html += `
         <span class="expenses employee-title">${expense.title}</span>
    <span class="expenses employee-category">${expense.category}</span>
    <span class="expenses employee-ammount">${expense.amount}</span>
    <span class="expenses employee-bill-date">${expense.bill_date.substring(0, 10)}</span>
    <span class="expenses employee-action "> `
            if (expense.approve_status == "pending") {
                html += `<p class="pending"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "approved") {
                html += `<p class="approved"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "rejected") {
                html += `<p class="rejected"> ${expense.approve_status}</`
            }

            html += ` </span>`

            document.getElementById("list-applicant").innerHTML = html;
        });
    }

}

document.getElementById('status').addEventListener("change", async () => {
    const expenseStatus = document.getElementById('status').value;
    // console.log(expenseStatus);

    const formData = new FormData();
    formData.append('expenseStatus',expenseStatus);

    const status = await generalFetchPost('/expense/filter-expense-status', formData);
    console.log(status);

    let html = ``;
    if (status.message == 'No Record Found') {
        html += `<h1>No Expense Claims Yet!!</h1>`
        document.getElementById("list-applicant").innerHTML = html;

    } else {
        html += ` <span class="header left-top">
        Title
    </span>
    <span class="header">
        Category
    </span>
    <span class="header">
        Ammount
    </span>
    <span class="header">
        Bill Date
    </span>
    <span class="header right-top">
        Status
    </span>`

        status.data.forEach(expense => {
            html += `
         <span class="expenses employee-title">${expense.title}</span>
    <span class="expenses employee-category">${expense.category}</span>
    <span class="expenses employee-ammount">${expense.amount}</span>
    <span class="expenses employee-bill-date">${expense.bill_date.substring(0, 10)}</span>
    <span class="expenses employee-action "> `
            if (expense.approve_status == "pending") {
                html += `<p class="pending"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "approved") {
                html += `<p class="approved"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "rejected") {
                html += `<p class="rejected"> ${expense.approve_status}</p>`
            }

            html += ` </span>`

        });
    }
    document.getElementById("list-applicant").innerHTML = html;
})

// Search by expense
document.getElementById("searchbox").addEventListener("input", async (e) => {
    let str = "";
    str += e.target.value;
    console.log(str);
  
    const formData = new FormData();
    formData.append("expense", str);
    console.log("Form data", formData);
  
    const expense = await generalFetchPost("/expense/filter-expense", formData);
  
    console.log(expense);
    let html = "";
    if (expense.message == 'No Record Found') {
        html += `<h1>No Expense Claims Yet!!</h1>`
        document.getElementById("list-applicant").innerHTML = html;

    } else {
        html += ` <span class="header left-top">
        Title
    </span>
    <span class="header">
        Category
    </span>
    <span class="header">
        Ammount
    </span>
    <span class="header">
        Bill Date
    </span>
    <span class="header right-top">
        Status
    </span>`

        expense.data.forEach(expense => {
            html += `
         <span class="expenses employee-title">${expense.title}</span>
    <span class="expenses employee-category">${expense.category}</span>
    <span class="expenses employee-ammount">${expense.amount}</span>
    <span class="expenses employee-bill-date">${expense.bill_date.substring(0, 10)}</span>
    <span class="expenses employee-action "> `
            if (expense.approve_status == "pending") {
                html += `<p class="pending"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "approved") {
                html += `<p class="approved"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "rejected") {
                html += `<p class="rejected"> ${expense.approve_status}</p>`
            }

            html += ` </span>`

        });
    }
    document.getElementById("list-applicant").innerHTML = html;
  });
  