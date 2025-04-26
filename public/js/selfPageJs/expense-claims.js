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
        
      console.log(formdata);
      
      document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
      {
        elem.style.filter = 'blur(3px)';
        elem.style.pointerEvents = 'none';
        elem.style.userSelect = 'none';
      });
      loader();
      setTimeout(async () =>
      {
       const result =  await generalFetchPost('/submitExpense', formdata)
        if (result.statusCode == 200)
        {
          showMsg("expense","Expense Request sent Successfully")
          setTimeout(() =>
          {
          //  document.getElementById("expenses-claim-form").reset();
          //  document.getElementById("expenses-claims").classList.toggle('blured');
          //   document.getElementById("expenses-claim-div").style.display = "none";
          //   getList();
            location.href = '/emp/expense-claims'
          }, 1000)
          document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
          {
            elem.style.filter = 'blur(0)';
            elem.style.pointerEvents = 'initial';
            elem.style.userSelect = 'initial';
          });
        } else
        { 
          document.getElementById('loader').remove();
          document.getElementById("expenses-claim-div").style.display = "block";
          document.getElementById("expenses-claim-div").style.width = "68`%";
          document.getElementById("expenses-claim-div").style.marginLeft = "-130px"
          document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
          {
            document.getElementById("expenses-claims").classList.toggle('blured');
            elem.style.filter = 'blur(0)';
            elem.style.pointerEvents = 'initial';
            elem.style.userSelect = 'initial';
          });
          showMsg("", result.message)
          // setTimeout(() =>
          // {
          //   location.href = '/emp/expense-claims'
          // }, 1000)
       }
      }, 1000);
    })
    await getList();
})

async function getList() {
    console.log("exp");
    let data = await generalFetchNew("/getExpense")
    if(data == false){
      window.location.href = '../login'
    }
    console.log(data);
    generateListOfHtml(data)
}

async function Expensecancel (id) {
  if(await is_confirm("Want To Cancel Applied Expense ?")){
    const expense_id = id.split('-')[1];
    const result = await getData("/cancel-expense",{exp_id:expense_id}) 
    if(result.statusCode === 500){
      showMsg("",result.message)
    }  else{
      showMsg("","Expense canceled");
    }
    await getList();         
    }
};


function generateListOfHtml(data) {
  

    let html = ``;
    if (data.message == "No Record Found") {
        html += `<h1>No Expense Claims</h1>`
        document.getElementById("list-applicant").innerHTML = html;
    } else {
        html += ` <span class="header left-top" id="expense_type_sorting" onclick = "sortByExpensetype()">
        Title <div><i class="fa-solid fa-caret-up" id="up_type"></i><i class="fa-solid fa-caret-down"id="down_type"></i></div>
    </span>
    <span class="header" id="category_sorting" onclick = "sortByExpenseCategory()">
        Category <div><i class="fa-solid fa-caret-up" id="up_category"></i><i class="fa-solid fa-caret-down" id="down_category"></i></div>
    </span>
    <span class="header" id="amount_sorting" onclick = "sortByExpenseAmount()">
        Amount <div><i class="fa-solid fa-caret-up" id="up_amount"></i><i class="fa-solid fa-caret-down" id="down_amount"></i></div>
    </span>
    <span class="header" id = "bill_sorting" onclick = "sortByExpenseBill()">
        Bill Date <div><i class="fa-solid fa-caret-up" id="up_bill"></i><i class="fa-solid fa-caret-down" id="down_bill"></i></div>
    </span>
    <span class="header right-top">
        Status
    </span>`
        data.data.forEach(expense => {

            html += `
    <span class="expenses employee-title">${expense.title}</span>
    <span class="expenses employee-category">${expense.category}</span>
    <span class="expenses employee-amount">${expense.amount}</span>
    <span class="expenses employee-bill-date">${expense.newExpense_date}</span>
    <span class="expenses employee-action "> `
            if (expense.approve_status == "pending") {
                html += `<div class="pending-div"> <p class="pending"> ${expense.approve_status}</p>  <i id="cancel-${expense.id}" onclick="Expensecancel(this.id)" class="fa-solid fa-xmark reject"></i></div>
`
            }
            if (expense.approve_status == "approved") {
                html += `<p class="approved"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "rejected") {
                html += `<p class="rejected"> ${expense.approve_status}</p>`
            }
            if (expense.approve_status == "canceled") {
              html += `<p class="canceled"> ${expense.approve_status}</p>`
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
    generateListOfHtml(status)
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
  
    console.log("Filter wala ............",expense);
   generateListOfHtml(expense)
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
        if(document.contains(document.getElementById('div-show-date-pop-up'))){
          removeDatePopUp();
        }
    }
});

// txt_custom_date_range.addEventListener('focus', function(){
//     showDatePopUp();
// });

// txt_custom_date_range.addEventListener('blur', function(){
//   removeDatePopUp();
// });

function yyyyMMdd(date){
  const temp_arr = date.split('/');

  return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
}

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

    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
    const today_date = current_date_time.split(',')[0];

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
  
    input_from_date.setAttribute('max', yyyyMMdd(today_date));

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
  
    input_to_date.setAttribute('max', yyyyMMdd(today_date));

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
    btn_go.innerHTML = 'Go&nbsp;&nbsp;&nbsp;<i class="fa-solid fa-arrow-right"></i>';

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

/*--------------------------------Filter Expense By Duration------------------------------------------*/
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
    
               generateListOfHtml(custom);
               removeDatePopUp();
            }
        });
    }else{
        const formData = new FormData();
        formData.append('expenseDuration',expenseDuration);
     
        const duration = await generalFetchPost('/expense/filter-expense-billDate', formData);
        console.log(duration);
     
        generateListOfHtml(duration)
    }
})

/*----------------------------------Sorting By Expense Type-------------------------------------------*/
let count = 0;
const sortByExpensetype = async () => {
  count++;
  if (count % 2 == 0) {
    console.log(count);
    document
      .getElementById("expense_type_sorting")
      .setAttribute("id", "expense_type_desc");
    var inputFlag = document
      .getElementById("expense_type_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_type").style.color = "var(--l-black)";
    document.getElementById("down_type").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(count);
    var inputFlag = document
      .getElementById("expense_type_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_type").style.color = "var(--l-black)";
    document.getElementById("up_type").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const expenseSortByExpensetype = await generalFetchPost(
    "/expense/filter-expenseType-sorting",
    formData
  );
  console.log(expenseSortByExpensetype);
  generateListOfHtml(expenseSortByExpensetype);
};

/*----------------------------------Sorting By Expense Category---------------------------------------*/
let countCategory = 0;
const sortByExpenseCategory = async () => {
  countCategory++;
  if (countCategory % 2 == 0) {
    console.log(countCategory);
    document
      .getElementById("category_sorting")
      .setAttribute("id", "category_desc");
    var inputFlag = document
      .getElementById("category_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_category").style.color = "var(--l-black)";
    document.getElementById("down_category").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(countCategory);
    var inputFlag = document
      .getElementById("category_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_category").style.color = "var(--l-black)";
    document.getElementById("up_category").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const expenseSortByExpenseCategory = await generalFetchPost(
    "/expense/filter-expenseCategory-sorting",
    formData
  );
  console.log(expenseSortByExpenseCategory);
  generateListOfHtml(expenseSortByExpenseCategory);
};

/*----------------------------------Sorting By Expense Amount--------------------------------------- */
let countAmount = 0;
const sortByExpenseAmount = async () => {
  countAmount++;
  if (countAmount % 2 == 0) {
    console.log(countAmount);
    document
      .getElementById("amount_sorting")
      .setAttribute("id", "amount_desc");
    var inputFlag = document
      .getElementById("amount_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_amount").style.color = "var(--l-black)";
    document.getElementById("down_amount").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(countAmount);
    var inputFlag = document
      .getElementById("amount_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_amount").style.color = "var(--l-black)";
    document.getElementById("up_amount").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const expenseSortByExpenseAmount = await generalFetchPost(
    "/expense/filter-expenseAmount-sorting",
    formData
  );
  console.log(expenseSortByExpenseAmount);
  generateListOfHtml(expenseSortByExpenseAmount);
};

/*----------------------------------Sorting By Expense Date-------------------------------------------*/
let countBill = 0;
const sortByExpenseBill = async () => {
  countBill++;
  if (countBill % 2 == 0) {
    console.log(countBill);
    document
      .getElementById("bill_sorting")
      .setAttribute("id", "bill_desc");
    var inputFlag = document
      .getElementById("bill_desc")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("up_bill").style.color = "var(--l-black)";
    document.getElementById("down_bill").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  } else {
    console.log(countBill);
    var inputFlag = document
      .getElementById("bill_sorting")
      .getAttribute("id");
    console.log(inputFlag);

    document.getElementById("down_bill").style.color = "var(--l-black)";
    document.getElementById("up_bill").style.color = "white";

    var formData = new FormData();
    formData.append("inputFlag", inputFlag);
  }
  const expenseSortByExpenseBill = await generalFetchPost(
    "/expense/filter-expenseBill-sorting",
    formData
  );
  console.log(expenseSortByExpenseBill);
  generateListOfHtml(expenseSortByExpenseBill);
};


const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});

const today_date = current_date_time.split(',')[0];

const bill_date = document.getElementById('bill_date');

bill_date.setAttribute('max', yyyyMMdd(today_date));

function yyyyMMdd(date){
  const temp_arr = date.split('/');

  return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
}

document.getElementById('custom-date-range').addEventListener('click', () => {
  txt_custom_date_range.style.display = 'block';
  showDatePopUp();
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

       generateListOfHtml(custom);
       removeDatePopUp();
    }
});
})