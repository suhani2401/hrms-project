const current_month = document.querySelector('.current-month');
const btn_prev_month = document.querySelector('.btn-prev-month');
const btn_next_month = document.querySelector('.btn-next-month');
const btn_leave = document.querySelector('.btn-leave');
const btn_birthday = document.querySelector('.btn-birthday');

btn_leave.classList.add('active');

btn_leave.addEventListener('click', function(){
    btn_leave.classList.add('active');
    btn_birthday.classList.remove('active');
});

btn_birthday.addEventListener('click', function(){
    btn_birthday.classList.add('active');
    btn_leave.classList.remove('active');
});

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
            elem.addEventListener('click', function(){
                
                if(Array.from(btn_birthday.classList).includes('active') && elem.innerText != ''){
                    // let leaveData = await getData('')
                  
                    showList(this, [
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                    ]);
                }
            });
        }
        else{
            elem.addEventListener('click', function(){
                if(elem.innerText != ''){
                    showList(this, [
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                        'Anjali Rai',
                        'Suhani Patel',
                        'Parmita Upadhyay',
                        'Parth Bhavsar',
                        'Akshay Sangani',
                        'Swapnil Singh',
                        'Hiren Parmar',
                        'Sagar Dihora',
                        'Nitesh Bind',
                    ]);
                }
            });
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


btn_prev_month.addEventListener('click',async function(){
    let prev_month = getPrevMonth(cur_month);

    if(prev_month != 'none'){
        cur_month = prev_month;
        makeCalendar(prev_month);
        if(!Array.from(btn_birthday.classList).includes('active')){

            let leavesData = await getData('/hr/all-leaves',{year :year,
                month : prev_month
            });
        console.log(leavesData);

        }else{
            let birthdays = await getData('/hr/birthdays',{year:year,month:prev_month});
            console.log(birthdays);
        }
        
    }
});

btn_next_month.addEventListener('click',async function(){
    // let cur_month = month;
    let next_month = getNextMonth(cur_month);

   
    if(next_month != 'none'){
        cur_month = next_month;
        makeCalendar(next_month);
        if(!Array.from(btn_birthday.classList).includes('active')){

            let leavesData = await getData('/hr/all-leaves',{year :year,
                month : next_month
            });
           console.log(leavesData);

        }else{
            let birthdays = await getData('/hr/birthdays',{year:year,month:next_month});
            console.log(birthdays);
        }
        
    }
});

function nth(n){
    if(n > 3 && n < 21){
        return `${n}th`;
    }
    else if(n.slice(-1) == '1'){
        return `${n}st`;
    }
    if(n.slice(-1) == '2'){
        return `${n}nd`;
    }
    if(n.slice(-1) == '3'){
        return `${n}rd`;
    }
    return `${n}th`;
}

function showList(date_elem, list_of_names){

    const div_list = document.createElement('div');
    div_list.style.display = 'flex';
    div_list.style.flexDirection = 'column';
    div_list.style.backgroundColor = 'white';
    div_list.style.boxShadow = '0 0 2px 2px var(--blue-shadow)';
    div_list.style.padding = '20px';
    div_list.style.borderRadius = '20px';
    div_list.style.position = 'fixed';
    div_list.style.top = '50%';
    div_list.style.left = '50%';
    div_list.style.transform = 'translate(-50%, -50%)';
    div_list.style.alignItems = 'center';
    div_list.style.justifyContent = 'center';
    div_list.style.gap = '15px';
    div_list.style.width = '550px';
    div_list.style.height = '50%';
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

    span_close.addEventListener('click', function(){
        document.body.removeChild(div_list);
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
    span_date.style.borderRadius = '20px 20px 0 0';
    span_date.style.textAlign = 'center';

    const title = Array.from(btn_birthday.classList).includes('active') ? 'Birthdays on ' : 'Leaves applied on ';

   

    span_date.innerText = `${title} ${nth(date_elem.innerText)} ${cur_month}, ${year}`;

    const div_list_container = document.createElement('div');
    div_list_container.style.display = 'flex';
    div_list_container.style.flexWrap = 'wrap';
    div_list_container.style.alignItems = 'center';
    div_list_container.style.justifyContent = 'center';
    div_list_container.style.gap = '10px';
    div_list_container.style.marginTop = '45px';
    div_list_container.style.overflow = 'auto';

    list_of_names.forEach(name=>{
        const span_name = document.createElement('span');
        span_name.style.backgroundColor = 'var(--blue)';
        span_name.style.color = 'white';
        span_name.style.padding = '5px';
        span_name.style.paddingRight = '10px';
        span_name.style.cursor = 'pointer';
        span_name.style.borderRadius = '5px';
        span_name.innerText = name;
        span_name.addEventListener('click', function(){
            window.location.href = './emp-profile?user_id=83';
        });
        div_list_container.appendChild(span_name);
    });

    div_list.appendChild(span_close);
    div_list.appendChild(span_date);
    div_list.appendChild(div_list_container);

    document.querySelectorAll(`.div-calendar-date`).forEach(elem=>{
        document.body.removeChild(elem);
    });

    document.body.appendChild(div_list);
}