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
        document.getElementById("expenses-claims").classList.toggle('blured');
        document.getElementById("expenses-claim-div").style.display = "block";
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("expenses-claims").classList.toggle('blured');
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



    document.getElementById("submit").addEventListener("click",async () => {
        let formdata = new FormData(document.getElementById("expenses-claim-form"));
        document.getElementById("expenses-claim-form").reset();
        console.log(formdata);

       const result =  await generalFetchPost('/submitExpense', formdata)
       if(result.statusCode ==200){
           showMsg("expense","Expense Request sent Successfully")
   
           document.getElementById("expenses-claims").classList.toggle('blured');
           document.getElementById("expenses-claim-div").style.display = "none";
           getList();

       }else{
        showMsg(result.message)
       }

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
        html += `<h1>No Expense Claims</h1>`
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
    <span class="expenses employee-amount">${expense.amount}</span>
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

            html += `</span>`

        });
    }
    
    document.getElementById("list-applicant").innerHTML = html;
}

/*--------------------------------Filter Expense By Status------------------------------------- */
document.getElementById('status').addEventListener("change", async () => {
     expenseStatus = document.getElementById('status').value;
    console.log(expenseStatus);

    const formData = new FormData();
    formData.append('expenseStatus',expenseStatus);

    const status = await generalFetchPost('/expense/filter-expense-status', formData);
    console.log(status);

    let html = ``;
    if (status.message == 'No Record Found') {
        html += `<h1>No Expense Claims</h1>`
        document.getElementById("list-applicant").innerHTML = html;

    } else {
        html += ` <span class="header left-top">
        Title
    </span>
    <span class="header">
        Category
    </span>
    <span class="header">
        Amount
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
    <span class="expenses employee-amount">${expense.amount}</span>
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

/*--------------------------------Expense Search By Title---------------------------------------*/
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
        html += `<h1>No Expense Claims</h1>`
        document.getElementById("list-applicant").innerHTML = html;

    } else {
        html += ` <span class="header left-top">
        Title
    </span>
    <span class="header">
        Category
    </span>
    <span class="header">
        Amount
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
    <span class="expenses employee-amount">${expense.amount}</span>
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

const txt_custom_date_range = document.getElementById('custom-date-range');
const select_duration = document.getElementById('duration');

select_duration.addEventListener('change', function(){
    if(select_duration.value == 'custom'){
        txt_custom_date_range.style.display = 'block';
        showDatePopUp();
    }
    else{
        txt_custom_date_range.style.display = 'none';
    }
});

function showDatePopUp(){
    const div_date_pop_up = document.createElement('div');
    div_date_pop_up.style.display = 'flex';
    div_date_pop_up.style.flexDirection = 'column';
    div_date_pop_up.style.backgroundColor = 'white';
    // div_date_pop_up.style.color = 'black';
    div_date_pop_up.style.padding = '20px';
    div_date_pop_up.style.borderRadius = '20px';
    div_date_pop_up.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_date_pop_up.style.gap = '10px';
    div_date_pop_up.style.position = 'fixed';
    div_date_pop_up.style.top = `${select_duration.offsetTop + select_duration.offsetHeight + 120}px`;
    div_date_pop_up.style.left = `${select_duration.offsetLeft + 200}px`;
    div_date_pop_up.style.zIndex = '103';
    div_date_pop_up.style.width = '300px';
    // div_date_pop_up.style.top = filter_with_date.offsetTop + filter_with_date.offsetHeight;
    div_date_pop_up.setAttribute('id','div-show-date-pop-up');

    const span_from_date = document.createElement('span');
    span_from_date.innerText = 'From:';
    span_from_date.style.color = 'var(--blue);'
    span_from_date.style.fontWeight = 'bold;'
    span_from_date.style.fontSize = '1em';

    const span_to_date = document.createElement('span');
    span_to_date.innerText = 'To:';
    span_to_date.style.color = 'var(--blue);'
    span_to_date.style.fontWeight = 'bold;'
    span_to_date.style.fontSize = '1em';

    const input_from_date = document.createElement('input');
    input_from_date.setAttribute('type', 'date');
    // input_from_date.setAttribute('placeholder', 'From Date');
    input_from_date.setAttribute('id', 'ip-from-date');
    input_from_date.style.padding = '10px';
    input_from_date.style.borderRadius = '10px';
    input_from_date.style.border = '1px solid var(--blue)';
    input_from_date.style.width = '100%';
    input_from_date.style.textAlign = 'center';
    input_from_date.style.fontSize = '1em';

    input_from_date.addEventListener('change', updateDate);

    input_from_date.addEventListener('focus', function(){
        input_from_date.style.outline = 'none';
        input_from_date.style.border = '2px solid var(--blue)';
    });

    input_from_date.addEventListener('blur', function(){
        input_from_date.style.border = '1px solid var(--blue)';
    });

    const input_to_date = document.createElement('input');
    input_to_date.setAttribute('type', 'date');
    // input_to_date.setAttribute('placeholder', 'To Date');
    input_to_date.setAttribute('id', 'ip-to-date');
    input_to_date.style.padding = '10px';
    input_to_date.style.borderRadius = '10px';
    input_to_date.style.border = '1px solid var(--blue)';
    input_to_date.style.width = '100%';
    input_to_date.style.textAlign = 'center';
    input_to_date.style.fontSize = '1em';

    input_to_date.addEventListener('change', updateDate);

    input_to_date.addEventListener('focus', function(){
        input_to_date.style.outline = 'none';
        input_to_date.style.border = '2px solid var(--blue)';
    });

    input_to_date.addEventListener('blur', function(){
        input_to_date.style.border = '1px solid var(--blue)';
    });

    const btn_go = document.createElement('span');
    btn_go.setAttribute("id", "btn_go");
    btn_go.style.backgroundColor = 'var(--blue)';
    btn_go.style.color = 'white';
    btn_go.style.padding = '10px';
    btn_go.style.textAlign = 'center';
    btn_go.style.height = 'fit-content';
    btn_go.style.borderRadius = '10px';
    btn_go.style.cursor = 'pointer';
    btn_go.innerHTML = 'Go&nbsp;&nbsp;&nbsp;<i class="fa-solid fa-forward"></i>';

    const icon_close = document.createElement('span');
    icon_close.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    icon_close.style.position = 'absolute';
    icon_close.style.top = '4px';
    icon_close.style.cursor = 'pointer';
    icon_close.style.right = '10px';
    icon_close.style.fontSize = '2em';
    icon_close.style.color = 'var(--blue)';

    icon_close.addEventListener('click', function(){
        document.body.removeChild(div_date_pop_up);
    });

    div_date_pop_up.appendChild(span_from_date);
    div_date_pop_up.appendChild(input_from_date);
    div_date_pop_up.appendChild(span_to_date);
    div_date_pop_up.appendChild(input_to_date);
    div_date_pop_up.appendChild(btn_go);
    div_date_pop_up.appendChild(icon_close);

    document.body.appendChild(div_date_pop_up);


    if(txt_custom_date_range.value){
        const custom_date_range_arr = txt_custom_date_range.value.split(' ~ ');
        input_from_date.value = custom_date_range_arr[0];
        input_to_date.value = custom_date_range_arr[1];
    }
}


function removeDatePopUp(){
    document.body.removeChild(document.getElementById('div-show-date-pop-up'));
}

function updateDate(){

    if(document.getElementById('ip-to-date').value < document.getElementById('ip-from-date').value){
        document.getElementById('ip-to-date').value = '';
    }

    document.getElementById('ip-to-date').setAttribute('min', document.getElementById('ip-from-date').value);

    txt_custom_date_range.value = `${document.getElementById('ip-from-date').value || '    -  -  '} ~ ${ document.getElementById('ip-to-date').value || '    -  -  '}`;
}   

/*--------------------------------Filter Expense By Duration------------------------------------- */
document.getElementById('duration').addEventListener("change", async () => {
    let expenseDuration = document.getElementById('duration').value;
    console.log("Duration",expenseDuration);

    if(expenseDuration == "custom"){
        document.getElementById('btn_go').addEventListener('click', async function(){
            if(txt_custom_date_range.value){
                const custom_date_range_arr = txt_custom_date_range.value.split(' ~ ');
                const input_from_date = document.getElementById('ip-from-date');
                console.log(input_from_date);
                const input_to_date = document.getElementById('ip-to-date');

                input_from_date.value = custom_date_range_arr[0];
                input_to_date.value = custom_date_range_arr[1];
    
                const formData = new FormData();
                formData.append("from_date", input_from_date.value);
                formData.append("to_date", input_to_date.value);
    
                let custom = await generalFetchPost('/expense/filter-expense-billDate', formData);
    
                let html = ``;
                if (custom.message == 'No Record Found') {
                    html += `<h1>No Expense Claims</h1>`
                    document.getElementById("list-applicant").innerHTML = html;
             
                } else {
                    html += ` <span class="header left-top">
                    Title
                </span>
                <span class="header">
                    Category
                </span>
                <span class="header">
                    Amount
                </span>
                <span class="header">
                    Bill Date
                </span>
                <span class="header right-top">
                    Status
                </span>`
             
                custom.data.forEach(expense => {
                        html += `
                     <span class="expenses employee-title">${expense.title}</span>
                <span class="expenses employee-category">${expense.category}</span>
                <span class="expenses employee-amount">${expense.amount}</span>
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
            }
    
            removeDatePopUp();
        });
    }else{


        removeDatePopUp();
        const formData = new FormData();
        formData.append('expenseDuration',expenseDuration);
     
        const duration = await generalFetchPost('/expense/filter-expense-billDate', formData);
        console.log(duration);
     
        let html = ``;
        if (duration.message == 'No Record Found') {
            html += `<h1>No Expense Claims</h1>`
            document.getElementById("list-applicant").innerHTML = html;
     
        } else {
            html += ` <span class="header left-top">
            Title
        </span>
        <span class="header">
            Category
        </span>
        <span class="header">
            Amount
        </span>
        <span class="header">
            Bill Date
        </span>
        <span class="header right-top">
            Status
        </span>`
     
        duration.data.forEach(expense => {
                html += `
             <span class="expenses employee-title">${expense.title}</span>
        <span class="expenses employee-category">${expense.category}</span>
        <span class="expenses employee-amount">${expense.amount}</span>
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
    }
})


