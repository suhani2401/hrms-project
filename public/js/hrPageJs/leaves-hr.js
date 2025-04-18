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

const today = new Date();

const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
]

function getMonth(mon) {
    return months[mon];
}

function getDay(date) {
    const dt = new Date(date);
    return dt.toLocaleString('en-IN', { weekday: 'long' });
}

function getDayCount(day) {
    switch (day) {
        case 'Sunday': return 1;
        case 'Monday': return 2;
        case 'Tuesday': return 3;
        case 'Wednesday': return 4;
        case 'Thursday': return 5;
        case 'Friday': return 6;
        case 'Saturday': return 7;
    }
}

function getPrevMonth(month) {
    switch (month) {
        case 'January': return 'none';
        case 'February': return 'January';
        case 'March': return 'February';
        case 'April': return 'March';
        case 'May': return 'April';
        case 'June': return 'May';
        case 'July': return 'June';
        case 'August': return 'July';
        case 'September': return 'August';
        case 'October': return 'September';
        case 'November': return 'October';
        case 'December': return 'November';
    }
}

function getNextMonth(month) {
    switch (month) {
        case 'January': return 'February';
        case 'February': return 'March';
        case 'March': return 'April';
        case 'April': return 'May';
        case 'May': return 'June';
        case 'June': return 'July';
        case 'July': return 'August';
        case 'August': return 'September';
        case 'September': return 'October';
        case 'October': return 'November';
        case 'November': return 'December';
        case 'December': return 'none';
    }
}

function getDaysInMonth(year, month) {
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

function makeCalendar(mon) {

    if (mon == 'January') {
        btn_prev_month.style.backgroundColor = 'var(--l-black)';
    }
    else if (mon == 'December') {
        btn_next_month.style.backgroundColor = 'var(--l-black)';
    }
    else {
        btn_prev_month.style.backgroundColor = 'var(--icon-color)';
        btn_next_month.style.backgroundColor = 'var(--icon-color)';
    }


    let count = 1;
    document.querySelectorAll('.date').forEach(elem => {
        elem.innerText = '';
        elem.style.backgroundColor = 'var(--tab-bg)';

        const new_elem = elem.cloneNode(true);
        elem.replaceWith(new_elem);

        if (count > 7) {
            count = 1;
        }
        if (count == 1 || count == 7) {
            new_elem.style.color = 'var(--d-red)';
        }
        else {
            new_elem.addEventListener('click', function () {
                if (new_elem.innerText != '') {
                    showList(new_elem);
                }
            });
        }
        count++;
    });

    current_month.innerText = `${mon}, ${year}`;
    const day_count = getDayCount(month_starting_day[mon]);
    // console.log(day_count);
    for (i = day_count, j = 1; j <= days_in_month[mon]; i++, j++) {
        let span = document.querySelector(`.date-box-${i}`);
        span.innerText = j;
        // console.log(i, j);

        // console.log(month, cur_month);

        if (month == cur_month && span.innerText == today.getDate()) {
            span.style.backgroundColor = 'var(--highlight)';
        }
    }
}

btn_prev_month.addEventListener('click', function () {
    let prev_month = getPrevMonth(cur_month);

    if (prev_month != 'none') {
        cur_month = prev_month;
        makeCalendar(prev_month);
        // let leavesData = await getData('/hr/all-leaves',{year :year,
        //     month : prev_month
        // });
        // console.log(leavesData);
    }
    // console.log(prev_month, year);


});

btn_next_month.addEventListener('click', function () {
    // let cur_month = month;
    let next_month = getNextMonth(cur_month);

    if (next_month != 'none') {
        cur_month = next_month;
        makeCalendar(next_month);
        // let leavesData = await getData('/hr/all-leaves',{year :year,
        //     month : next_month
        // });
        // console.log(leavesData);
    }
    console.log(next_month, year);
});

function nth(n) {
    if (n > 3 && n < 21) {
        return `${n}th`;
    }
    else if (n.slice(-1) == '1') {
        return `${n}st`;
    }
    if (n.slice(-1) == '2') {
        return `${n}nd`;
    }
    if (n.slice(-1) == '3') {
        return `${n}rd`;
    }
    return `${n}th`;
}

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

async function showList(date_elem) {
    console.log(`${date_elem.innerText} ${cur_month} ${year}`);
    let leavesData = await getData('/hr/all-leaves', {
        year: year,
        month: cur_month,
        date: date_elem.innerText
    });
    // console.log('dgdgs', leavesData);

    const merged_arr = [...leavesData.data.approved, ...leavesData.data.pending, ...leavesData.data.rejected];

    // console.log(merged_arr);

    const list_of_names = [];

    for (const obj of merged_arr) {
        // console.log(obj.user_id, obj.fname, obj.lname, obj.status);
        list_of_names.push({
            emp_id: obj.emp_id,
            user_id: obj.user_id,
            fname: obj.fname,
            lname: obj.lname,
            status: obj.status,
            reason: obj.leave_reason,
            leave_type: obj.leave_type
        });
    }

    console.log(list_of_names);

    const div_list = document.createElement('div');
    div_list.style.display = 'flex';
    div_list.style.flexDirection = 'column';
    div_list.style.backgroundColor = 'white';
    div_list.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_list.style.padding = '20px';
    div_list.style.borderRadius = '10px';
    div_list.style.position = 'fixed';
    div_list.style.top = '50%';
    div_list.style.left = '50%';
    div_list.style.transform = 'translate(-50%, -50%)';
    div_list.style.alignItems = 'center';
    div_list.style.justifyContent = 'center';
    div_list.style.gap = '15px';
    div_list.style.width = '550px';
    div_list.style.height = '30%';
    div_list.style.zIndex = '100';
    div_list.classList.add('div-calendar-date');

    const span_close = document.createElement('span');
    span_close.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    span_close.style.position = 'absolute';
    span_close.style.top = '0';
    span_close.style.right = '10px';
    span_close.style.borderRadius = '50%';
    span_close.style.color = 'white';
    span_close.style.zIndex = '100';
    span_close.style.fontSize = '2em';
    span_close.style.cursor = 'pointer';

    span_close.addEventListener('click', function () {
        document.body.removeChild(div_list);
        document.querySelectorAll('body > *:not(.div-calendar-date)').forEach(elem => {
            elem.style.filter = 'blur(0)';
            elem.style.pointerEvents = 'initial';
            elem.style.userSelect = 'initial';
        });

        document.body.removeChild(document.querySelector('.div-leave-info'));
    });

    const span_date = document.createElement('span');
    span_date.style.backgroundColor = 'var(--blue)';
    span_date.style.color = 'white';
    span_date.style.fontWeight = 'bold';
    span_date.style.fontSize = '1.2em';
    span_date.style.position = 'absolute';
    span_date.style.top = '0';
    span_date.style.left = '0';
    span_date.style.width = '100%';
    span_date.style.padding = '10px';
    span_date.style.borderRadius = '7px 7px 0 0';
    span_date.style.textAlign = 'center';

    const date_to_be_shown = `${nth(date_elem.innerText)} ${cur_month}, ${year}`;
    span_date.innerText = `Leaves applied on ${date_to_be_shown}`;

    const div_list_container = document.createElement('div');
    div_list_container.style.display = 'flex';
    div_list_container.style.flexWrap = 'wrap';
    div_list_container.style.alignItems = 'center';
    div_list_container.style.justifyContent = 'center';
    div_list_container.style.gap = '10px';
    div_list_container.style.marginTop = '45px';
    div_list_container.style.overflow = 'auto';

    if (list_of_names.length > 0) {
        list_of_names.forEach(obj => {
            const span_name = document.createElement('span');

            if (obj.status == 'approved') {
                span_name.style.backgroundColor = 'var(--green)';
            }
            else if (obj.status == 'pending') {
                span_name.style.backgroundColor = 'var(--orange)';
            }
            else {
                span_name.style.backgroundColor = 'var(--d-red)';
            }

            span_name.style.color = 'white';
            span_name.style.padding = '5px';
            // span_name.style.paddingRight = '10px';
            span_name.style.cursor = 'pointer';
            span_name.style.borderRadius = '5px';
            // span_name.style.textAlign = 'center';
            span_name.innerText = `${capitalizeFirstLetter(obj.fname)} ${capitalizeFirstLetter(obj.lname)}`;
            span_name.addEventListener('click', function () {
                showLeaveInfo({
                    'Employee ID': obj.emp_id || '-',
                    'Employee Name': span_name.innerText || '-',
                    'Date': date_to_be_shown || '-',
                    'Leave Type': obj.leave_type || '-',
                    'Reason': obj.reason || '-',
                    'Status': capitalizeFirstLetter(obj.status) || '-'
                });
            });
            div_list_container.appendChild(span_name);
        });
    }
    else {
        const span_name = document.createElement('span');
        span_name.style.color = 'var(--blue)';
        span_name.style.fontSize = '1.2em';
        span_name.style.fontWeight = '600';
        span_name.innerText = 'No Leave Applications';
        div_list_container.appendChild(span_name);
    }


    div_list.appendChild(span_close);
    div_list.appendChild(span_date);
    div_list.appendChild(div_list_container);

    document.querySelectorAll(`.div-calendar-date`).forEach(elem => {
        document.body.removeChild(elem);
    });

    document.body.appendChild(div_list);

    document.querySelectorAll('body > *:not(.div-calendar-date)').forEach(elem => {
        elem.style.filter = 'blur(3px)';
        elem.style.pointerEvents = 'none';
        elem.style.userSelect = 'none';
    });
}

document.addEventListener("DOMContentLoaded", async () => {

    makeCalendar(month);
    // let leavesData = await getData('/hr/all-leaves',{year :year,
    //     month : cur_month
    // });
    // console.log("entered dom load");


    document.getElementById("add_btn").addEventListener("click", () => {
        document.getElementById("dashboard-calendar").classList.toggle("blured");
        document.getElementById("dashboard-lists").classList.toggle("blured");
        document.getElementById("holiday-form-hr").style.display = "block"
    })
    document.getElementById("cancel").addEventListener("click", () => {
        document.getElementById("dashboard-calendar").classList.toggle("blured");
        document.getElementById("dashboard-lists").classList.toggle("blured");

        document.getElementById("holiday-form-hr").style.display = "none"
    })

    document.getElementById("submit").addEventListener("click", () => {
        let formdata = new FormData(document.getElementById("holiday-form"));
        console.log(formdata);

        generalFetchPost('/publicHolidays', formdata)
        document.getElementById("dashboard-calendar").classList.toggle("blured");
        document.getElementById("dashboard-lists").classList.toggle("blured");
        document.getElementById("holiday-form-hr").style.display = "none"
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

function showLeaveInfo(obj) {
    console.log(obj);

    const div_leave_info = document.createElement('div');
    div_leave_info.style.display = 'grid';
    div_leave_info.style.gridTemplateColumns = 'repeat(2, auto)';
    div_leave_info.style.backgroundColor = 'white';
    div_leave_info.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_leave_info.style.padding = '22px';
    div_leave_info.style.borderRadius = '10px';
    div_leave_info.style.position = 'fixed';
    div_leave_info.style.top = '50%';
    div_leave_info.style.left = '50%';
    div_leave_info.style.transform = 'translate(83%, -50%)';
    div_leave_info.style.alignItems = 'center';
    // div_leave_info.style.justifyContent = 'center';
    div_leave_info.style.gap = '15px';
    div_leave_info.style.width = '350px';
    div_leave_info.style.zIndex = '100';
    div_leave_info.classList.add('div-leave-info');

    const left_arrow = document.createElement('span');
    left_arrow.innerHTML = '<i class="fa-solid fa-left-long"></i>';
    left_arrow.style.position = 'absolute';
    left_arrow.style.top = '110px';
    left_arrow.style.left = '-11px';
    left_arrow.style.color = 'white';
    left_arrow.style.fontSize = '2em';

    div_leave_info.appendChild(left_arrow);

    for (const key in obj) {
        // console.log(key, obj[key]);

        const key_elem = document.createElement('span');
        key_elem.innerText = key + ':';
        key_elem.style.color = 'var(--l-black)';


        const val = document.createElement('span');
        val.innerText = obj[key];

        // if(key == 'Status'){
        //     if(obj[key] == 'Pending')
        // }

        div_leave_info.appendChild(key_elem);
        div_leave_info.appendChild(val);
    }

    document.querySelectorAll(`.div-leave-info`).forEach(elem => {
        document.body.removeChild(elem);
    });

    document.body.appendChild(div_leave_info);

}

getList();
async function getList() {


    const data = await generalFetch('/hr/leave-listing');
    console.log(data);

    generateHTML(data);
}



function generateHTML(data) {
    console.log("here");

    let html = ``;
    if (data.pending.length == 0) {
        html += `<h2>No requests for leaves</h2>`
        document.getElementById("dashboard-lists").innerHTML = html;
    }
    else {
        console.log('helooooooooooo.....');
        html += `<span class="header left-top">
        Employee id
    </span>
    <span class="header">
        Employee name
    </span>
    <span class="header">
        Leave Type
    </span>
    <span class="header">
        Reason
    </span>
    <span class="header">
        Leave Date
    </span>
    <span class="header right-top">
        Action
    </span>
`
        data.pending.forEach(leave => {
            html += `
        <span class="leave employee-id">${leave.emp_id}</span>
    <span class="leave employee-name">${leave.fname} ${leave.lname}</span>
    <span class="leave employee-type">${leave.leave_type} ${leave.is_half ? '- Half Day' : '- Full Day'}</span>
    <span class="leave employee-reason">${leave.leave_reason}</span>
    <span class="leave employee-date">${leave.date}</span>
    <span class="leave employee-action">
        <div class="action">
            <i id="accept_${leave.leave_id}" class="fa-solid fa-check accept"></i>
            <i id="reject_${leave.leave_id}" class="fa-solid fa-xmark reject"></i>
        </div>
    </span>
`

        });

        document.getElementById("leave-list").innerHTML = html;

        data.pending.forEach(leave => {
            document.getElementById(`accept_${leave.leave_id}`).addEventListener("click", async () => {
                let x = await getData("/hr/approve-leave", { status: "approved", id: leave.leave_id });
                if (x.statusCode !== 500) {

                    showMsg("", "Leave approved")
                    await getList();
                } else {
                    showMsg("", "Error in approval of reject")
                }
            })

            document.getElementById(`reject_${leave.leave_id}`).addEventListener("click", async () => {
                if(await is_confirm("Want to reject leave?")){
                    let x = await getData("/hr/approve-leave", { status: "rejected", id: leave.leave_id });
                    if (x.statusCode !== 500) {
    
                        showMsg("", "Leave Rejected")
                        await getList();
                    } else {
                        showMsg("", "Error in approval of reject")
                    }
                }
            })
        })
    }
}