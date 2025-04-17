const page_title = document.getElementById('page-title');

page_title.innerText = 'Attendance';

// i_attendance.classList.add('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_attendance.classList.add('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item'); 
nav_expense_claims.classList.remove('active-nav-item');
let currentPage = 1;

document.addEventListener("DOMContentLoaded", () => {
    //   document.getElementById('duration').value = 'Duration'
    // const currentDate = new Date();
    let date = getDate();
    loadAttendanceData(currentPage,date);
    console.log("hellow");
    // let day = currentDate.getDate();
    // const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
    // const year = currentDate.getFullYear();
    // const din = currentDate.getDay();
    // let day1 = ''
    // if(din == 1){
    //     day1 = day
    // }
    // if(din == 2){
    //     day1 = day-1
    // }
    // if(din == 3){
    //     day1 = day-2
    // }
    // if(din == 4){
    //     day1 = day-3
    // }
    // if(din == 5){
    //     day1 = day-4
    // }
    // const date = `${year}-${month}-${13} - ${year}-${month}-${day+1}`
    // console.log(`Today's date is...................... ${date}`);
    // loadAttendanceData(currentPage,date);


    // Add event listeners to pagination buttons after they're created
    document.addEventListener('click', (e) => {
        console.log("im called...................");
        const target = e.target;
        if (target.classList.contains('button')) {

            const pageNoElement = document.getElementById('page_no');
            let newPage = parseInt(pageNoElement.innerHTML);

            if (target.id === '<<') {
                newPage = 1;
            } else if (target.id === '<') {
                newPage = Math.max(1, newPage - 1);
            } else if (target.id === '>') {
                newPage = newPage + 1; 
            } else if (target.id === '>>') {
                newPage = 'last';

            }

                currentPage = newPage;
                let date = getDate();
                loadAttendanceData(currentPage,date);
        }
    });
});

async function loadAttendanceData(page,date) {
    try {

        // document.getElementById('duration').value = 'Duration'

        if(page == 'last'){
            page = localStorage.getItem('totalPages')
        }
        const result = await getData('/emp/attendance', {
            // dateDuration: '01-03-2025 - 03-04-2025',
            dateDuration: date,
            currentPage: page
        });

        if(result.statusCode == 400){
            window.location.href = '../login'
        }

        const info = result.data.currentData;
        const totalPages = result.data.totalPages;
        const totalEntries = result.data.totalEntries;
        localStorage.setItem("totalPages",totalPages)

        if(page == totalPages){
            currentPage = totalPages;
        }

        const employeeStats = result.data.data;
        let employeeStatsParent = document.getElementById('attendance-emp-status-tab');

        employeeStatsParent.innerHTML = `
            <div class="days">               
                <div class="attendance-status">
                    <span class="status-name">Days</span>
                    <span class="status-count">${employeeStats.attendance}</span>
                </div>
            </div>
            <div class="late">
                <div class="attendance-status">
                    <span class="status-name">Late</span>
                    <span class="status-count">${employeeStats.late}</span>
                </div>
            </div>
            <div class="absent">
                <div class="attendance-status">
                    <span class="status-name">Absent</span>
                    <span class="status-count">${employeeStats.absent}</span>
                </div>
            </div>
            <div class="half-days">
                <div class="attendance-status"> 
                    <span class="status-name">Half Days</span>
                    <span class="status-count">${employeeStats.halfDays}</span>
                </div>
            </div>
            <div class="total-office">
                <div class="attendance-status">
                    <span class="status-name">Total Office</span>
                    <span class="status-count">${employeeStats.totalOffice}</span>
                </div>
            </div>
            <div class="total-worked">
                <div class="attendance-status">
                    <span class="status-name">Total Worked</span>
                    <span class="status-count">${employeeStats.workedHours}</span>
                </div>
            </div>
            <div class="productivity-ratio">
                <div class="attendance-status">
                    <span class="status-name">Productivity Ratio</span>
                    <span class="status-count">${employeeStats.productivityRatio}</span>
                </div>
            </div>
        `

        // Update table content
        const table = document.getElementById('attendance-data');
        // Clear existing rows except header
        while (table.rows.length > 1) {
            table.deleteRow(1);
        }

        console.log("info length", info.length);

        if(info.length == 0){
            const tr = document.createElement('tr');
            tr.innerHTML = `<h3 style = "color: var(--red); text-align: center;">&nbsp;&nbsp;&nbsp;No data found</h3>`
            table.appendChild(tr);
        }

        info.forEach(ele => {
            const tr = document.createElement('tr');

            if(parseInt((ele.workingTime).split(' ')[0]) >= 9){
                tr.innerHTML = `
                <td>${ele.date}</td>
                <td>${ele.entryTime}</td>
                <td>${ele.breakTime}</td>
                <td>${ele.exitTime}</td>
                <td><div class="working-hours" id='workingTime'><i class="fa-solid fa-circle" style="color: var(--green); font-size: 0.7em;"></i>${ele.workingTime}</div></td>
            `;
                table.appendChild(tr);
            }
            else{
                tr.innerHTML = `
                <td>${ele.date}</td>
                <td>${ele.entryTime}</td>
                <td>${ele.breakTime}</td>
                <td>${ele.exitTime}</td>
                <td><div class="working-hours-late" id='workingTime'><i class="fa-solid fa-circle" style="color: var(--red); font-size: 0.7em;"></i>${ele.workingTime}</div></td>
            `;
                table.appendChild(tr);
            }
        });

        
        //border radius in last row
        const last_tr = table.lastElementChild;
        const first_td = last_tr.firstElementChild;
        first_td.style.borderRadius = "0 0 0 10px";

        const last_td = last_tr.lastElementChild;
        last_td.style.borderRadius = "0 0 10px 0"


        //update showing entries
        let showEntryDiv = document.querySelector('.show-entries');
        if(!showEntryDiv){
            showEntryDiv = document.createElement('div');
            showEntryDiv.className = 'show-entries';
            document.querySelector('.pagination-parent').appendChild(showEntryDiv)
        }
        showEntryDiv.innerHTML = `<span>Showing ${(currentPage*5)-4} to ${((currentPage-1)*5)+Object.keys(info).length} of ${totalEntries} entries</span>`

        //update pagination
        let paginationDiv = document.querySelector('.pagination');
        if (!paginationDiv) {
            paginationDiv = document.createElement('div');
            paginationDiv.className = 'pagination';
            document.querySelector('.pagination-parent').appendChild(paginationDiv)
        }

        paginationDiv.innerHTML = `
            <button class="button" id='<<'><<</button>
            <button class="button" id='<'><</button>
            <div class="button" id="page_no">${currentPage}</div>
            <button class="button" id='>'>></button>
            <button class="button" id='>>'>>></button>
        `;
        
        // Disable buttons if at first or last page
        document.getElementById('<<').style.pointerEvents = currentPage === 1 ? 'none' : 'auto';
        document.getElementById('<').style.pointerEvents = currentPage === 1 ? 'none' : 'auto';
        document.getElementById('>').style.pointerEvents = currentPage === totalPages ? 'none' : 'auto';
        document.getElementById('>>').style.pointerEvents = currentPage === totalPages ? 'none' : 'auto';
        

    } catch (error) {
        console.error('Error loading attendance data:', error);
    }
}


// ----------------------------------------------------------filter----------------------------------------------------------------

const txt_custom_date_range = document.getElementById('custom-date-range');
const select_duration = document.getElementById('filter');

function yyyyMMdd(date){
    const temp_arr = date.split('/');
  
    return `${temp_arr[2]}-${temp_arr[1].toString().padStart(2, '0')}-${temp_arr[0].toString().padStart(2, '0')}`;
}

txt_custom_date_range.addEventListener('focus', function(){
    txt_custom_date_range.style.outline = '2px solid var(--blue)';
});

txt_custom_date_range.addEventListener('blur', function(){
    txt_custom_date_range.style.outline = 'none';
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
    div_date_pop_up.style.top = `${select_duration.offsetTop + select_duration.offsetHeight + 160}px`;
    div_date_pop_up.style.right = `50px`;
    div_date_pop_up.style.zIndex = '103';
    div_date_pop_up.style.width = '300px';
    // div_date_pop_up.style.top = filter_with_date.offsetTop + filter_with_date.offsetHeight;
    div_date_pop_up.setAttribute('id','div-show-date-pop-up');

    const span_from_date = document.createElement('span');
    span_from_date.innerText = 'From:';
    span_from_date.style.color = 'var(--blue);'
    span_from_date.style.fontWeight = 'bold;'
    span_from_date.style.fontSize = '1em';

    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
  
    const today_date = current_date_time.split(',')[0];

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
    btn_go.innerHTML = 'Go&nbsp;&nbsp;&nbsp;<i class="fa-solid fa-forward"></i>';

    // btn_go.addEventListener('click', function(){
    //     removeDatePopUp();
    //     console.log(txt_custom_date_range.value);
    // });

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
        const custom_date_range_arr = txt_custom_date_range.value.split(' - ');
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

    txt_custom_date_range.value = `${document.getElementById('ip-from-date').value || '    -  -  '} - ${ document.getElementById('ip-to-date').value || '    -  -  '}`;


}

document.getElementById('filter').addEventListener("change",() => {

    let date = getDate();
    loadAttendanceData(currentPage,date)
    console.log("date is here",date);

    // document.addEventListener('click', (e) => {
    //     // const target = e.target;
    //     // if (target.classList.contains('button')) {

    //     //     const pageNoElement = document.getElementById('page_no');
    //     //     let newPage = parseInt(pageNoElement.innerHTML);

    //     //     if (target.id === '<<') {
    //     //         newPage = 1;
    //     //     } else if (target.id === '<') {
    //     //         newPage = Math.max(1, newPage - 1);
    //     //     } else if (target.id === '>') {
    //     //         newPage = newPage + 1; 
    //     //     } else if (target.id === '>>') {
    //     //         newPage = 'last';

    //     //     }

    //             // currentPage = newPage;
    //             loadAttendanceData(currentPage,date);
            
    //     // }
    // });

})

function getDate() {
        let Duration = document.getElementById('duration').value;
        console.log("Duration",Duration);
    
        if(Duration == 'custom'){
            console.log("in custom range");
            txt_custom_date_range.style.display = 'block';
            showDatePopUp();
            // btn_go.addEventListener('click', function(){
            //     removeDatePopUp();
            //     console.log(txt_custom_date_range.value);
            // });
        }
        else if(Duration == 'Duration'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
            const din = currentDate.getDay();
            let day1 = ''
            if(din == 1){
                day1 = day
            }
            if(din == 2){
                day1 = day-1
            }
            if(din == 3){
                day1 = day-2
            }
            if(din == 4){
                day1 = day-3
            }
            if(din == 5){
                day1 = day-4
            }
            return `${year}-${month}-${13} - ${year}-${month}-${day+1}`
            // const date = `${year}-${month}-${day-4} - ${year}-${month}-${day+1}`
            console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'today'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
            return `${year}-${month}-${day} - ${year}-${month}-${day+1}`
            // console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'yesterday'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
    
            //let date = `${year}-${month}-${day-1} - ${year}-${month}-${day}`
            if((day == 1) && (month ==1 || month == 2 || month == 4 || month == 6 || month == 8 || month == 9 || month == 11)){
                 return `${year}-${month-1}-31 - ${year}-${month}-${day}`
            }
    
            if((day == 1) && (month ==3 || month == 5 || month == 7 || month == 10 || month == 12)){
                return`${year}-${month-1}-30 - ${year}-${month}-${day}`
           }
            // console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'last7days'){
            txt_custom_date_range.style.display = 'none';
    
            // const currentDate = new Date();
            // const day = currentDate.getDate();
            // const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            // const year = currentDate.getFullYear();
            // const date = `${year}-${month}-${day-6} - ${year}-${month}-${day+1}`
    
            const date = setdate();
            return date;
            console.log(date);
            // console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'last30days'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
            return `${year}-${month-1}-${day} - ${year}-${month}-${day+1}`
            // console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'thismonth'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
            return `${year}-${month}-1 - ${year}-${month}-30`
            console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        else if(Duration == 'lastmonth'){
            txt_custom_date_range.style.display = 'none';
    
            const currentDate = new Date();
            const day = currentDate.getDate();
            const month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
            const year = currentDate.getFullYear();
            return `${year}-${month-1}-1 - ${year}-${month-1}-30`
            console.log(`Today's date is...................... ${date}`);
            loadAttendanceData(currentPage,date);
            removeDatePopUp();
        }
        
    
        // btn_go.addEventListener('click', function(){
        //     removeDatePopUp();
        //     fromToDate = txt_custom_date_range.value
        //     // loadAttendanceData2(fromToDate)
        //     console.log(txt_custom_date_range.value);
        //     loadAttendanceData(currentPage,fromToDate);
    
        //     // Add event listeners to pagination buttons after they're created
        //     document.addEventListener('click', (e) => {
        
        //         const target = e.target;
        //         if (target.classList.contains('button')) {
        
        //             const pageNoElement = document.getElementById('page_no');
        //             let newPage = parseInt(pageNoElement.innerHTML);
        
        //             if (target.id === '<<') {
        //                 newPage = 1;
        //             } else if (target.id === '<') {
        //                 newPage = Math.max(1, newPage - 1);
        //             } else if (target.id === '>') {
        //                 newPage = newPage + 1; 
        //             } else if (target.id === '>>') {
        //                 newPage = 'last';
        
        //             }
        
        //             if (newPage !== currentPage) {
        //                 currentPage = newPage;
        //                 loadAttendanceData(currentPage,fromToDate);
        //             }
        //         }
        //     });
        // });
    
}

function setdate(){
    let currentDate = new Date();
    let day = currentDate.getDate();
    let month = currentDate.getMonth() + 1; // Add 1 as months are zero-based
    let year = currentDate.getFullYear();
    let date = `${year}-${month}-${day-6} - ${year}-${month}-${day+1}`

    if((day < 7) && (month ==3 || month == 5 || month == 7 || month == 10 || month == 12)){
        
        let day1 = 30 - (6-day)
        date = `${year}-${month-1}-${day1} - ${year}-${month}-${day+1}`
    }

    if((day < 7)  && (month ==1 || month == 2 || month == 4 || month == 6 || month == 8 || month == 9 || month == 11)){
        
        let day1 = 31 - (6-day)
        date = `${year}-${month-1}-${day1} - ${year}-${month}-${day+1}`
    }
    // console.log(date);
    return date


}




