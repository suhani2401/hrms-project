// const page_title = document.getElementById("page-title");

// page_title.innerText = "Expense Claims";

// const btn_expense = document.querySelector('.btn-expense-claim');
// const list_applicant = document.querySelector('.list-applicant');
// const expenseFilter = document.getElementById('category_expense');
// const expenseSearch = document.getElementById('exp_title_expense');


// const btn_history = document.querySelector('.btn-expense-history');
// const list_applicant_history = document.querySelector('.list-applicant-history');
// const historyFilter = document.getElementById('category_history');
// const historySearch = document.getElementById('exp_title_history');


// btn_expense.classList.add("active");

// activateTab(btn_expense);

// function activateTab (tab)
// {
//     if (tab == btn_expense)
//     {
//         expenseFilter.removeAttribute("hidden");
//         expenseSearch.removeAttribute("hidden");
//         historyFilter.setAttribute("hidden", '');
//         historySearch.setAttribute("hidden", '');
//         list_applicant_history.style.display = "none";
//         list_applicant.style.display = "grid";
//         btn_history.classList.remove('active');
//         btn_expense.classList.add('active');
//     }
//     else if (tab == btn_history)
//     {
//         historyFilter.removeAttribute("hidden");
//         historySearch.removeAttribute("hidden");
//         expenseFilter.setAttribute("hidden", '');
//         expenseSearch.setAttribute("hidden", '')
//         list_applicant_history.style.display = "grid";
//         list_applicant.style.display = "none";
//         btn_history.classList.add('active');
//         btn_expense.classList.remove('active');
//     }

// }

// btn_expense.addEventListener("click", function ()
// {
//     activateTab(btn_expense);
// });

// btn_history.addEventListener("click", function ()
// {
//     activateTab(btn_history);
// });

// // i_expense_claims.classList.add('active-nav-item');
// // i_attendance.classList.remove('active-nav-item');
// // i_hotline.classList.remove('active-nav-item');
// // i_dashboard.classList.remove('active-nav-item');
// // i_leaves.classList.remove('active-nav-item');

// nav_expense_claims.classList.add("active-nav-item");
// nav_attendance.classList.remove("active-nav-item");
// nav_dashboard.classList.remove("active-nav-item");
// nav_leaves.classList.remove("active-nav-item");
// nav_teams.classList.remove("active-nav-item");
// nav_resignation.classList.remove("active-nav-item");

// // document.addEventListener('DOMContentLoaded', async () => {
// getList();
// async function getList ()
// {
//     let data = await generalFetchNew("/hr/show_expenses");
//     console.log("Expense data ", data);
//     generateHtmlListExpense(data);

//     const result = await generalFetchNew("/hr/expenseHistory");
//     console.log("expense History", result);
//     generateHtmlListHistory(result);
// }

// async function generateHtmlListHistory (data)
// {
//     let html = ``;
//     if (data.message == "No Record Found")
//     {
//         html = `<h2>No requests</h2>`;
//         document.getElementById("list-applicant-history").innerHTML = html;
//     } else
//     {
//         html += `<span class="header left-top">
//         Employee id
//     </span>
//     <span class="header">
//         Employee name
//     </span>
//     <span class="header">
//         Title
//     </span>
//     <span class="header">
//         Category
//     </span>
//     <span class="header">
//         Amount
//     </span>
//     <span class="header">
//         Bill Date
//     </span>
//     <span class="header">
//         Bill (file)
//     </span>
//     <span class="header right-top">
//         Status
//     </span>
// `;
//         data.data.forEach((expense) =>
//         {
//             html += `
//     <span class="expenses employee-id">${expense.user_id}</span>
//     <span class="expenses employee-name">${expense.fname} ${expense.lname}</span>
//     <span class="expenses employee-title">${expense.title}</span>
//     <span class="expenses employee-category">${expense.category}</span>
//     <span class="expenses employee-amount">${expense.amount}</span>
//     <span class="expenses employee-bill-date">${expense.bill_date.substring(0, 10)}</span>
//      <span class="expenses employee-bill-file">    <div id="dl_link">  <a class="link" id="exp_${expense.id}">View PDF</a></div></span>
//     <span class="expenses employee-action "> `
//             if (expense.approve_status == "pending")
//             {
//                 html += `<p class="pending"> ${expense.approve_status}</p>`
//             }
//             if (expense.approve_status == "approved")
//             {
//                 html += `<p class="approved"> ${expense.approve_status}</p>`
//             }
//             if (expense.approve_status == "rejected")
//             {
//                 html += `<p class="rejected"> ${expense.approve_status}</p>`
//             }

//             html += `</span>`;
//         });
//         document.getElementById("list-applicant-history").innerHTML = html;

//     document.getElementById("list-applicant").innerHTML = html;
//     // if (expense.expenseFile) {
//     //     // document.getElementById("dl-label").style.display = "block";
//     //     document.getElementById("dl_link").style.display = "block";
//     //     // document.getElementById("marksheet").value = "";
//     //     document.getElementById("exp").addEventListener("click", () => {
//     //         window.open(expense.expenseFile);
//     //         return false;
//     //     })
//     // } else {
//     //     // document.getElementById("dl-label").style.display = "none";
//     //     // document.getElementById("marksheet").value = data.document[0].marksheet_file;
//     // }
//     data.data.forEach((expense) => {
//       if (expense.expenseFile) {
//         // document.getElementById("dl-label").style.display = "block";
//         document.getElementById("dl_link").style.display = "block";
//         // document.getElementById("marksheet").value = "";
//         document
//           .getElementById(`exp_${expense.id}`)
//           .addEventListener("click", (e) => {
//             e.preventDefault();
//             // console.log("expenses..........................",expense.expenseFile);
//            window.location.href = `${expense.expenseFile}`
//             return false;
//           });
//       } else {
//         // document.getElementById("dl-label").style.display = "none";
//         // document.getElementById("marksheet").value = data.document[0].marksheet_file;
//       }
//       document
//         .getElementById(`accept_${expense.id}`)
//         .addEventListener("click", async () => {
//           let x = await getData("/hr/approve", {
//             user_id: expense.user_id,
//             id: expense.id,
//           });
//           getList();
//         });
//     })
//         }    }
// async function generateHtmlListExpense (data)
// {
//     let html = ``;
//     if (data.message == "No Record Found")
//     {
//         html = `<h2>No requests</h2>`;
//         document.getElementById("list-applicant").innerHTML = html;
//     } else
//     {
//         html += `<span class="header left-top">
//         Employee id
//     </span>
//     <span class="header">
//         Employee name
//     </span>
//     <span class="header">
//         Title
//     </span>
//     <span class="header">
//         Category
//     </span>
//     <span class="header">
//         Amount
//     </span>
//     <span class="header">
//         Bill Date
//     </span>
//     <span class="header">
//         Bill (file)
//     </span>
//     <span class="header right-top">
//         Action
//     </span>
// `;
//         data.data.forEach((expense) =>
//         {
//             html += `
//         <span class="expenses employee-id">${expense.user_id}</span>
//     <span class="expenses employee-name">${expense.fname} ${expense.lname}</span>
//     <span class="expenses employee-title">${expense.title}</span>
//     <span class="expenses employee-category">${expense.category}</span>
//     <span class="expenses employee-Amount">${expense.amount}</span>
//     <span class="expenses employee-bill-date"> ${expense.bill_date}</span>
//     <span class="expenses employee-bill-file">    <div id="dl_link">  <a class="link" id="exp_${expense.id}">View PDF</a></div>
// </span>
//     <span class="expenses employee-action">
//         <div class="action">
//             <i id="accept_${expense.id}" class="fa-solid fa-check accept"></i>
//             <i id="reject_${expense.id}" class="fa-solid fa-xmark reject"></i>
//         </div>
//     </span>
// `;
//         });
//         document.getElementById("list-applicant").innerHTML = html;

//         data.data.forEach((expense) =>
//         {
//             if (expense.expenseFile)
//             {
//                 // document.getElementById("dl-label").style.display = "block";
//                 document.getElementById("dl_link").style.display = "block";
//                 // document.getElementById("marksheet").value = "";
//                 document
//                     .getElementById(`exp_${expense.id}`)
//                     .addEventListener("click", (e) =>
//                     {
//                         e.preventDefault();
//                         console.log(expense.expenseFile);
//                         window.open("/" + expense.expenseFile);
//                         return false;
//                     });
//             } else
//             {
//                 // document.getElementById("dl-label").style.display = "none";
//                 // document.getElementById("marksheet").value = data.document[0].marksheet_file;
//             }
//             document
//                 .getElementById(`accept_${expense.id}`)
//                 .addEventListener("click", async () =>
//                 {
//                     let x = await getData("/hr/approve", {
//                         user_id: expense.user_id,
//                         id: expense.id,
//                     });
//                     getList();
//                 });
//         });
//     }
// }
// /*----------------------------------Expense Filter By Category--------------------------------- */
// document.getElementById("category_expense").addEventListener("change", async () =>
// {
//     let categoryData = document.getElementById("category_expense").value;
//     let formData = new FormData();
//     formData.append("category", categoryData);

//     const expenseFilterByCategory = await generalFetchPost(
//         "/hr/search_by_category",
//         formData
//     );
//     console.log(expenseFilterByCategory);
//     generateHtmlListExpense(expenseFilterByCategory)
// });

// document.getElementById("category_history").addEventListener("change", async () =>
// {
//     let categoryData = document.getElementById("category_history").value;
//     let formData = new FormData();
//     formData.append("category", categoryData);

//     const expenseFilterByCategory = await generalFetchPost(
//         "/hr/history_search_by_category",
//         formData
//     );
//     console.log(expenseFilterByCategory);
//     generateHtmlListHistory(expenseFilterByCategory)
// });

// /*----------------------------------Expense Filter By Title--------------------------------- */
// document.getElementById("exp_title_expense").addEventListener("input", async (e) =>
// {
//     let str = "";
//     str += e.target.value;
//     console.log(str);
//     let formData = new FormData();
//     formData.append("expenseTitle", str);

//     const expenseFilterByTitle = await generalFetchPost(
//         "/search_by_expname",
//         formData
//     );
//     console.log(expenseFilterByTitle);
//     generateHtmlListExpense(expenseFilterByTitle);
// })

// document.getElementById("exp_title_expense").addEventListener("input", async (e) =>
// {
//     let str = "";
//     str += e.target.value;
//     console.log(str);
//     let formData = new FormData();
//     formData.append("expenseTitle", str);

//     const expenseFilterByTitle = await generalFetchPost(
//         "/history_search_by_expname",
//         formData
//     );
//     console.log(expenseFilterByTitle);
//     generateHtmlListExpense(expenseFilterByTitle);
// })

// // document.getElementById("exp_title_history").addEventListener("input", async (e) =>
// // {
// //     let str = "";
// //     str += e.target.value;
// //     console.log(str);
// //     let formData = new FormData();
// //     formData.append("expenseTitle", str);

// //     const expenseFilterByTitle = await generalFetchPost(
// //         "/history_search_by_expname",
// //         formData
// //     );
// //     console.log(expenseFilterByTitle);
// //     generateHtmlListHistory(expenseFilterByTitle);
// // })

// Skip to content
const page_title = document.getElementById("page-title");

page_title.innerText = "Expense Claims";

const btn_expense = document.querySelector('.btn-expense-claim');
const list_applicant = document.querySelector('.list-applicant');

const expenseFilter = document.getElementById('category_expense');

const expenseSearch = document.getElementById('exp_title_expense');

const btn_history = document.querySelector('.btn-expense-history');

const list_applicant_history = document.querySelector('.list-applicant-history');

const historyFilter = document.getElementById('category_history');

const historySearch = document.getElementById('exp_title_history');

btn_expense.classList.add("active");

activateTab(btn_expense);

function activateTab (tab)

{

    if (tab == btn_expense)

    {

        expenseFilter.removeAttribute("hidden");

        expenseSearch.removeAttribute("hidden");

        historyFilter.setAttribute("hidden", '');

        historySearch.setAttribute("hidden", '');

        list_applicant_history.style.display = "none";

        list_applicant.style.display = "grid";

        btn_history.classList.remove('active');

        btn_expense.classList.add('active');

    }

    else if (tab == btn_history)

    {

        historyFilter.removeAttribute("hidden");

        historySearch.removeAttribute("hidden");

        expenseFilter.setAttribute("hidden", '');

        expenseSearch.setAttribute("hidden", '')

        list_applicant_history.style.display = "grid";

        list_applicant.style.display = "none";

        btn_history.classList.add('active');

        btn_expense.classList.remove('active');

    }

}

btn_expense.addEventListener("click", function ()

{

    activateTab(btn_expense);

});

btn_history.addEventListener("click", function ()

{

    activateTab(btn_history);

});

// i_expense_claims.classList.add('active-nav-item');

// i_attendance.classList.remove('active-nav-item');

// i_hotline.classList.remove('active-nav-item');

// i_dashboard.classList.remove('active-nav-item');

// i_leaves.classList.remove('active-nav-item');

nav_expense_claims.classList.add("active-nav-item");

nav_attendance.classList.remove("active-nav-item");

nav_dashboard.classList.remove("active-nav-item");

nav_leaves.classList.remove("active-nav-item");

nav_teams.classList.remove("active-nav-item");

nav_resignation.classList.remove("active-nav-item");

// document.addEventListener('DOMContentLoaded', async () => {

getList();

async function getList ()

{

    let data = await generalFetchNew("/hr/show_expenses");

    console.log("Expense data ", data);

    generateHtmlListExpense(data);

    const result = await generalFetchNew("/hr/expenseHistory");

    console.log("expense History", result);

    generateHtmlListHistory(result);

}

async function generateHtmlListHistory (data)

{

    let html = ``;

    if (data.message == "No Record Found")

    {

        html = `<h2>No requests</h2>`;

        document.getElementById("list-applicant-history").innerHTML = html;

    } else

    {

        html += `<span class="header left-top">

        Employee id

    </span>

    <span class="header">

        Employee name

    </span>

    <span class="header">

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

    <span class="header">

        Bill (file)

    </span>

    <span class="header right-top">

        Status

    </span>

`;

        data.data.forEach((expense) =>

        {

            html += `

    <span class="expenses employee-id">${expense.user_id}</span>

    <span class="expenses employee-name">${expense.fname} ${expense.lname}</span>

    <span class="expenses employee-title">${expense.title}</span>

    <span class="expenses employee-category">${expense.category}</span>

    <span class="expenses employee-amount">${expense.amount}</span>

    <span class="expenses employee-bill-date">${expense.bill_date.substring(0, 10)}</span>

     <span class="expenses employee-bill-file">    <div id="dl_link1">  <a class="link" id="historyexp_${expense.id}">View PDF</a></div></span>

    <span class="expenses employee-action "> `

            if (expense.approve_status == "pending")

            {

                html += `<p class="pending"> ${expense.approve_status}</p>`

            }

            if (expense.approve_status == "approved")

            {

                html += `<p class="approved"> ${expense.approve_status}</p>`

            }

            if (expense.approve_status == "rejected")

            {

                html += `<p class="rejected"> ${expense.approve_status}</p>`

            }
            if (expense.approve_status == "canceled")
                {
                    html += `<p class="canceled"> ${expense.approve_status}</p>`
                }

    

            html += `</span>`;

        });

        document.getElementById("list-applicant-history").innerHTML = html;

        data.data.forEach((expense) =>

        {

            if (expense.expenseFile)

            {

                // document.getElementById("dl-label").style.display = "block";

                document.getElementById("dl_link1").style.display = "block";

                // document.getElementById("marksheet").value = "";

                document

                    .getElementById(`historyexp_${expense.id}`)

                    .addEventListener("click", (e) =>

                    {

                        e.preventDefault();

                        console.log(expense.expenseFile);
                        window.open(expense.expenseFile)
                        // window.location.href = `${expense.expenseFile}`

                        return false;

                    });

            } else

            {

                // document.getElementById("dl-label").style.display = "none";

                // document.getElementById("marksheet").value = data.document[0].marksheet_file;

            }

        });

    }

}

async function generateHtmlListExpense (data)

{

    let html = ``;

    if (data.message == "No Record Found")

    {

        html = `<h2>No requests</h2>`;

        document.getElementById("list-applicant").innerHTML = html;

    } else

    {

        html += `<span class="header left-top">

        Employee id

    </span>

    <span class="header">

        Employee name

    </span>

    <span class="header">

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

    <span class="header">

        Bill (file)

    </span>

    <span class="header right-top">

        Action

    </span>

`;

        data.data.forEach((expense) =>

        {

            html += `

        <span class="expenses employee-id">${expense.user_id}</span>

    <span class="expenses employee-name">${expense.fname} ${expense.lname}</span>

    <span class="expenses employee-title">${expense.title}</span>

    <span class="expenses employee-category">${expense.category}</span>

    <span class="expenses employee-Amount">${expense.amount}</span>

    <span class="expenses employee-bill-date"> ${expense.bill_date}</span>

    <span class="expenses employee-bill-file">    <div id="dl_link">  <a class="link" target='_blank' href='${expense.expenseFile}' id="exp_${expense.id}"  >View PDF</a></div>

</span>

    <span class="expenses employee-action">

        <div class="action">

            <i id="accept_${expense.id}" class="fa-solid fa-check accept"></i>

            <i id="reject_${expense.id}" class="fa-solid fa-xmark reject"></i>

        </div>

    </span>

`;

        });

        document.getElementById("list-applicant").innerHTML = html;

        data.data.forEach((expense) =>

        {

        //     if (expense.expenseFile)

        //     {

        //         // document.getElementById("dl-label").style.display = "block";

        //         document.getElementById("dl_link").style.display = "block";

        //         // document.getElementById("marksheet").value = "";

        //         // document

        //         //     .getElementById(`exp_${expense.id}`)

        //         //     .addEventListener("click", (e) =>

        //         //     {

        //         //         e.preventDefault();

        //         //         console.log(expense.expenseFile);

        //         //         window.open(expense.expenseFile);
                        

        //         //         return false;

        //         //     });

        //     } else

        //     {

        //         // document.getElementById("dl-label").style.display = "none";

        //         // document.getElementById("marksheet").value = data.document[0].marksheet_file;

        //     }

            document

                .getElementById(`accept_${expense.id}`)

                .addEventListener("click", async () =>

                {

                    let x = await getData("/hr/approve", {

                        user_id: expense.user_id,

                        id: expense.id,

                    });

                    getList();

                });
            document

                .getElementById(`reject_${expense.id}`)

                .addEventListener("click", async () =>

                {

                    let x = await getData("/hr/reject", {

                        user_id: expense.user_id,

                        id: expense.id,

                    });

                    getList();

                });

        });

    }

}

/*----------------------------------Expense Filter By Category--------------------------------- */

document.getElementById("category_expense").addEventListener("change", async () =>

{

    let categoryData = document.getElementById("category_expense").value;

    let formData = new FormData();

    formData.append("category", categoryData);

    const expenseFilterByCategory = await generalFetchPost(

        "/hr/search_by_category",

        formData

    );

    console.log(expenseFilterByCategory);

    generateHtmlListExpense(expenseFilterByCategory)

});

document.getElementById("category_history").addEventListener("change", async () =>

{

    let categoryData = document.getElementById("category_history").value;
    let formData = new FormData();
    formData.append("category", categoryData);

    const expenseFilterByCategory = await generalFetchPost(
        "/hr/history_search_by_category",
        formData
    );
    console.log(expenseFilterByCategory);
    generateHtmlListHistory(expenseFilterByCategory)
});

/*----------------------------------Expense Filter By Title--------------------------------- */
document.getElementById("exp_title_expense").addEventListener("input", async (e) =>
{
    let str = "";
    str += e.target.value;
    console.log(str);
    let formData = new FormData();
    formData.append("expenseTitle", str);

    const expenseFilterByTitle = await generalFetchPost(
        "/search_by_expname",
        formData
    );
    console.log(expenseFilterByTitle);
    generateHtmlListExpense(expenseFilterByTitle);
})

document.getElementById("exp_title_history").addEventListener("input", async (e) =>
{
    let str = "";
    str += e.target.value;
    console.log(str);
    let formData = new FormData();
    formData.append("expenseTitle", str);

    const expenseFilterByTitle = await generalFetchPost(
        "/history_search_by_expname",
        formData
    );
    console.log(expenseFilterByTitle);
    generateHtmlListHistory(expenseFilterByTitle);
})
