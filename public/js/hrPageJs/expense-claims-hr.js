const page_title = document.getElementById('page-title');

page_title.innerText = 'Expense Claims';

// i_expense_claims.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');

nav_expense_claims.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_teams.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')


document.addEventListener('DOMContentLoaded',async()=>{
let data = await generalFetch('/hr/show_expenses');
console.log(data);

generateHtmlList(data);

})

function generateHtmlList(data){
    let html = ``;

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
            Ammount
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
`
data.forEach(expense => {
    
    html += `
            <span class="expenses employee-id">${expense.user_id}</span>
        <span class="expenses employee-name">Akshay</span>
        <span class="expenses employee-title">${expense.title}</span>
        <span class="expenses employee-category">${expense.category}</span>
        <span class="expenses employee-ammount">${expense.amount}</span>
        <span class="expenses employee-bill-date"> ${expense.bill_date}</span>
        <span class="expenses employee-bill-file"><a href="#">link</a></span>
        <span class="expenses employee-action">
            <div class="action">
                <i id="accept_${data.user_id}" class="fa-solid fa-check accept"></i>
                <i id="reject_${data.user_id}" class="fa-solid fa-xmark reject"></i>
            </div>
        </span>
    `

    document.getElementById("list-applicant").innerHTML = html;
});
}