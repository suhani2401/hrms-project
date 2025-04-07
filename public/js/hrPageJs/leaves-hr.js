const page_title = document.getElementById('page-title');

page_title.innerText = 'Leaves';

// i_leaves.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_leaves.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
nav_teams.classList.remove('active-nav-item');
nav_resignation.classList.remove('active-nav-item')



const current_month = document.querySelector('.current-month');
const btn_prev_month = document.querySelector('.btn-prev-month');
const btn_next_month = document.querySelector('.btn-next-month');
const btn_leave = document.querySelector('.btn-leave');
const btn_birthday = document.querySelector('.btn-birthday');


const today = new Date();

const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
]

function getMonth(mon){
    return months[mon];
}

function getDay(date){
    const dt = new Date(date);
    return dt.toLocaleString('en-IN', {weekday: 'long'});
}

function getDayCount(day){
    switch(day){
        case 'Sunday' : return 1;
        case 'Monday' : return 2;
        case 'Tuesday' : return 3;
        case 'Wednesday' : return 4;
        case 'Thursday' : return 5;
        case 'Friday' : return 6;
        case 'Saturday' : return 7;
    }
}

function getPrevMonth(month){
    switch(month){
        case 'January' : return 'none';
        case 'February' : return 'January';
        case 'March' : return 'February';
        case 'April' : return 'March';
        case 'May' : return 'April';
        case 'June' : return 'May';
        case 'July' : return 'June';
        case 'August' : return 'July';
        case 'September' : return 'August';
        case 'October' : return 'September';
        case 'November' : return 'October';
        case 'December' : return 'November';
    }
}

function getNextMonth(month){
    switch(month){
        case 'January' : return 'February';
        case 'February' : return 'March';
        case 'March' : return 'April';
        case 'April' : return 'May';
        case 'May' : return 'June';
        case 'June' : return 'July';
        case 'July' : return 'August';
        case 'August' : return 'September';
        case 'September' : return 'October';
        case 'October' : return 'November';
        case 'November' : return 'December';
        case 'December' : return 'none';
    }
}

function getDaysInMonth(year, month){
    return new Date(year, month, 0).getDate();
}

// const day = today.getDate();
const month = getMonth(today.getMonth());
const year = today.getFullYear();

const days_in_month = {
    January: getDaysInMonth(year, 1),
    February: getDaysInMonth(year, 2),
    March: getDaysInMonth(year, 3),
    April: getDaysInMonth(year, 4),
    May: getDaysInMonth(year, 5),
    June: getDaysInMonth(year, 6),
    July: getDaysInMonth(year, 7),
    August: getDaysInMonth(year, 8),
    September: getDaysInMonth(year, 9),
    October: getDaysInMonth(year, 10),
    November: getDaysInMonth(year, 11),
    December: getDaysInMonth(year, 12)
}

// console.log(days_in_month);

const month_starting_day = {
    January: getDay(`${year}-01-01`),
    February: getDay(`${year}-02-01`),
    March: getDay(`${year}-03-01`),
    April: getDay(`${year}-04-01`),
    May: getDay(`${year}-05-01`),
    June: getDay(`${year}-06-01`),
    July: getDay(`${year}-07-01`),
    August: getDay(`${year}-08-01`),
    September: getDay(`${year}-09-01`),
    October: getDay(`${year}-10-01`),
    November: getDay(`${year}-11-01`),
    December: getDay(`${year}-12-01`)
}


// console.log(getDay('2025-03-31'));
// console.log(month_starting_day[month]);


let cur_month = month;

function makeCalendar(mon){

    if(mon == 'January'){
        btn_prev_month.style.backgroundColor = 'var(--l-black)';
    }
    else if(mon == 'December'){
        btn_next_month.style.backgroundColor = 'var(--l-black)';
    }
    else{
        btn_prev_month.style.backgroundColor = 'var(--icon-color)';
        btn_next_month.style.backgroundColor = 'var(--icon-color)';
    }


    let count = 1;
    document.querySelectorAll('.date').forEach(elem=>{
        elem.innerText = '';
        elem.style.backgroundColor = 'var(--tab-bg)';

        if(count > 7){
            count = 1;
        }
        if(count == 1 || count == 7){
            elem.style.color = 'var(--d-red)';
        }
        count++;
    });

    current_month.innerText = `${mon}, ${year}`;
    const day_count = getDayCount(month_starting_day[mon]);
    // console.log(day_count);
    for(i = day_count, j = 1; j <= days_in_month[mon];i++,j++){
        let span = document.querySelector(`.date-box-${i}`);
        span.innerText = j;
        // console.log(i, j);

        // console.log(month, cur_month);

        if(month == cur_month && span.innerText == today.getDate()){
            span.style.backgroundColor = 'var(--highlight)';
        }
    }
}

makeCalendar(month);

btn_prev_month.addEventListener('click', function(){
    let prev_month = getPrevMonth(cur_month);

    if(prev_month != 'none'){
        cur_month = prev_month;
        makeCalendar(prev_month);
    }
});

btn_next_month.addEventListener('click', function(){
    // let cur_month = month;
    let next_month = getNextMonth(cur_month);

    if(next_month != 'none'){
        cur_month = next_month;
        makeCalendar(next_month);
    }
});


document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("dashboard-calendar").classList.toggle("blured");
        document.getElementById("holiday-form-hr").style.display = "block"
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("dashboard-calendar").classList.toggle("blured");
        document.getElementById("holiday-form-hr").style.display = "none"
    })

    document.getElementById("submit").addEventListener("click", () => {
        let formdata = new FormData(document.getElementById("holiday-form"));
        console.log(formdata);

        if (generalFetchPost('/publicHolidays', formdata)) {
            document.getElementById("dashboard-calendar").classList.toggle("blured");
            document.getElementById("holiday-form-hr").style.display = "none"
        }

    })

})
const fileInput = document.getElementById("holiday-image");
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e) {
        document.getElementById('label-holiday').innerHTML = '<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;';
        document.getElementById("filename").innerHTML = `${file.name} &nbsp; uploaded`;
    };
});
