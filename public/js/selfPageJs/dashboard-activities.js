let employeeActivityParent = document.getElementById('emp-activity-list')

/*---------------------------------Fetch All Employee Actvities Data--------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("tab-activities").addEventListener("click",async()=>{
        let activitiesData = await generalFetch(`/employeeActivities`)

        employeeActivityParent.innerHTML = " "
        if(activitiesData.message == 'No Employee Activities Available'){
            employeeActivityParent.innerHTML += `<h2>No Record Found</h2>`
        }else{
            for(let i = 0; i<activitiesData.length; i++){
                let span_class;
    
                if( activitiesData[i].activity == 'Check-in'){
                    span_class = 'check-in';
                }
                else if(activitiesData[i].activity == 'Break-in'){
                    span_class = 'break-in';
                }
                else if(activitiesData[i].activity == 'Break-out'){
                    span_class = 'break-out';
                }
                else{
                    span_class = 'check-out';
                }
    
                employeeActivityParent.innerHTML += `
                 <div class="emp-activity-list-item" id="emp-activity">
                    <span class="emp-name" id="emp-name">${activitiesData[i].name}</span>
                    <span class=${span_class} id="activity-type">${activitiesData[i].activity}</span>
                    <span class="time" id="time">${activitiesData[i].time}</span>
                </div>`
            }
        }
    })
})

/*---------------------------------Employee Actvities Search By Name--------------------------- */
document.getElementById("filter-with-name").addEventListener("input",async(e)=>{
    employeeActivityParent.innerHTML = ""

    let formdata = new FormData();
    // console.log(e.target.value);
    let str = " "
    str += e.target.value;
    // console.log('str is', str);

    formdata.append("name", str)

    let result = await generalFetchPost('/searchEmployeeeActivitiesByName',formdata)
    // console.log('Search',result.data[0]);
    employeeActivityParent.innerHTML = " "
    if(result.message == 'No Record Found'){
        employeeActivityParent.innerHTML += `<h2>No Record Found</h2>`
    }
    for(let i = 0; i<result.data.length; i++){
        let span_class;

        if( result.data[i].activity == 'Check-in'){
            span_class = 'check-in';
        }
        else if(result.data[i].activity == 'Break-in'){
            span_class = 'break-in';
        }
        else if(result.data[i].activity == 'Break-out'){
            span_class = 'break-out';
        }
        else{
            span_class = 'check-out';
        }

        employeeActivityParent.innerHTML += `
         <div class="emp-activity-list-item" id="emp-activity">
            <span class="emp-name" id="emp-name">${result.data[i].name}</span>
            <span class=${span_class} id="activity-type">${result.data[i].activity}</span>
            <span class="time" id="time">${result.data[i].time}</span>
        </div>`
    }
})


const filter_with_time = document.getElementById('filter-with-time');

// filter_with_time.style.color = 'var(--blue)';

filter_with_time.addEventListener('focus', showTimePopUp);

let filter_time;

// filter_with_time.addEventListener('blur', removeTimePopUp);

function showTimePopUp(){
    const div_time_pop_up = document.createElement('div');
    div_time_pop_up.style.display = 'flex';
    div_time_pop_up.style.flexDirection = 'column';
    div_time_pop_up.style.backgroundColor = 'white';
    // div_time_pop_up.style.color = 'black';
    div_time_pop_up.style.padding = '20px';
    div_time_pop_up.style.borderRadius = '20px';
    div_time_pop_up.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_time_pop_up.style.gap = '15px';
    div_time_pop_up.style.position = 'fixed';
    div_time_pop_up.style.top = `${filter_with_time.offsetTop + filter_with_time.offsetHeight + 190}px`;
    div_time_pop_up.style.right = '15.5vw';
    div_time_pop_up.style.zIndex = '103';
    div_time_pop_up.style.width = '300px';
    // div_time_pop_up.style.top = filter_with_time.offsetTop + filter_with_time.offsetHeight;
    div_time_pop_up.setAttribute('id','div-show-time-pop-up');

    const span_from_time = document.createElement('span');
    span_from_time.innerText = 'From:';
    span_from_time.setAttribute('id','from_time')
    span_from_time.style.color = 'var(--blue);'
    span_from_time.style.fontWeight = 'bold;'
    span_from_time.style.fontSize = '1em';

    const span_to_time = document.createElement('span');
    span_to_time.innerText = 'To:';
    span_to_time.setAttribute('id','to_time')
    span_to_time.style.color = 'var(--blue);'
    span_to_time.style.fontWeight = 'bold;'
    span_to_time.style.fontSize = '1em';

    const input_from_time_HH = document.createElement('input');
    input_from_time_HH.setAttribute('type', 'text');
    input_from_time_HH.setAttribute('placeholder', 'HH');
    input_from_time_HH.setAttribute('id', 'ip-from-time-HH');
    input_from_time_HH.style.padding = '10px';
    input_from_time_HH.style.borderRadius = '10px';
    input_from_time_HH.style.border = '1px solid var(--blue)';
    input_from_time_HH.style.width = '60px';
    input_from_time_HH.style.textAlign = 'center';
    input_from_time_HH.style.fontSize = '1em';

    input_from_time_HH.addEventListener('keyup', updateTime);

    input_from_time_HH.addEventListener('focus', function(){
        input_from_time_HH.style.outline = 'none';
        input_from_time_HH.style.border = '2px solid var(--blue)';
    });

    input_from_time_HH.addEventListener('blur', function(){
        input_from_time_HH.style.border = '1px solid var(--blue)';
    });

    const input_from_time_MM = document.createElement('input');
    input_from_time_MM.setAttribute('type', 'text');
    input_from_time_MM.setAttribute('placeholder', 'MM');
    input_from_time_MM.setAttribute('id', 'ip-from-time-MM');
    input_from_time_MM.style.padding = '10px';
    input_from_time_MM.style.borderRadius = '10px';
    input_from_time_MM.style.border = '1px solid var(--blue)';
    input_from_time_MM.style.width = '60px';
    input_from_time_MM.style.textAlign = 'center';
    input_from_time_MM.style.fontSize = '1em';

    input_from_time_MM.addEventListener('keyup', updateTime);

    input_from_time_MM.addEventListener('focus', function(){
        input_from_time_MM.style.outline = 'none';
        input_from_time_MM.style.border = '2px solid var(--blue)';
    });

    input_from_time_MM.addEventListener('blur', function(){
        input_from_time_MM.style.border = '1px solid var(--blue)';
    });

    const select_from_meridiem = document.createElement('select');
    select_from_meridiem.setAttribute('id','select-from-meridiem');
    select_from_meridiem.style.padding = '10px';
    select_from_meridiem.style.borderRadius = '10px';
    select_from_meridiem.style.border = '1px solid var(--blue)';
    select_from_meridiem.style.width = '80px';
    select_from_meridiem.style.textAlign = 'center';
    select_from_meridiem.style.fontSize = '1em';
    select_from_meridiem.style.backgroundColor = 'white';

    const option_from_AM = document.createElement('option');
    option_from_AM.innerText = 'AM';

    const option_from_PM = document.createElement('option');
    option_from_PM.innerText = 'PM';

    select_from_meridiem.appendChild(option_from_AM);
    select_from_meridiem.appendChild(option_from_PM);

    select_from_meridiem.addEventListener('focus', function(){
        select_from_meridiem.style.outline = 'none';
        select_from_meridiem.style.border = '2px solid var(--blue)';
    });

    select_from_meridiem.addEventListener('blur', function(){
        select_from_meridiem.style.border = '1px solid var(--blue)';
    });

    select_from_meridiem.addEventListener('change', updateTime);

    const div_from_time = document.createElement('div');
    div_from_time.style.display = 'flex';
    div_from_time.style.gap = '10px';
    div_from_time.style.alignItems = 'center';
    div_from_time.style.justifyContent = 'center';

    const span_from_colon = document.createElement('span');
    span_from_colon.innerText = ':';
    span_from_colon.style.fontWeight = 'bold';

    div_from_time.appendChild(input_from_time_HH);
    div_from_time.appendChild(span_from_colon);
    div_from_time.appendChild(input_from_time_MM);
    div_from_time.appendChild(select_from_meridiem);

    const input_to_time_HH = document.createElement('input');
    input_to_time_HH.setAttribute('type', 'text');
    input_to_time_HH.setAttribute('placeholder', 'HH');
    input_to_time_HH.setAttribute('id', 'ip-to-time-HH');
    input_to_time_HH.style.padding = '10px';
    input_to_time_HH.style.borderRadius = '10px';
    input_to_time_HH.style.border = '1px solid var(--blue)';
    input_to_time_HH.style.width = '60px';
    input_to_time_HH.style.textAlign = 'center';
    input_to_time_HH.style.fontSize = '1em';

    input_to_time_HH.addEventListener('keyup', updateTime);

    input_to_time_HH.addEventListener('focus', function(){
        input_to_time_HH.style.outline = 'none';
        input_to_time_HH.style.border = '2px solid var(--blue)';
    });

    input_to_time_HH.addEventListener('blur', function(){
        input_to_time_HH.style.border = '1px solid var(--blue)';
    });

    const input_to_time_MM = document.createElement('input');
    input_to_time_MM.setAttribute('type', 'text');
    input_to_time_MM.setAttribute('placeholder', 'MM');
    input_to_time_MM.setAttribute('id', 'ip-to-time-MM');
    input_to_time_MM.style.padding = '10px';
    input_to_time_MM.style.borderRadius = '10px';
    input_to_time_MM.style.border = '1px solid var(--blue)';
    input_to_time_MM.style.width = '60px';
    input_to_time_MM.style.textAlign = 'center';
    input_to_time_MM.style.fontSize = '1em';

    input_to_time_MM.addEventListener('keyup', updateTime);

    input_to_time_MM.addEventListener('focus', function(){
        input_to_time_MM.style.outline = 'none';
        input_to_time_MM.style.border = '2px solid var(--blue)';
    });

    input_to_time_MM.addEventListener('blur', function(){
        input_to_time_MM.style.border = '1px solid var(--blue)';
    });


    const select_to_meridiem = document.createElement('select');
    select_to_meridiem.setAttribute('id','select-to-meridiem');
    select_to_meridiem.style.padding = '10px';
    select_to_meridiem.style.borderRadius = '10px';
    select_to_meridiem.style.border = '1px solid var(--blue)';
    select_to_meridiem.style.width = '80px';
    select_to_meridiem.style.textAlign = 'center';
    select_to_meridiem.style.fontSize = '1em';
    select_to_meridiem.style.backgroundColor = 'white';

    select_to_meridiem.addEventListener('change', updateTime);

    const option_to_AM = document.createElement('option');
    option_to_AM.innerText = 'AM';

    const option_to_PM = document.createElement('option');
    option_to_PM.innerText = 'PM';

    select_to_meridiem.appendChild(option_to_AM);
    select_to_meridiem.appendChild(option_to_PM);

    select_to_meridiem.addEventListener('focus', function(){
        select_to_meridiem.style.outline = 'none';
        select_to_meridiem.style.border = '2px solid var(--blue)';
    });

    select_to_meridiem.addEventListener('blur', function(){
        select_to_meridiem.style.border = '1px solid var(--blue)';
    });

    const div_to_time = document.createElement('div');
    div_to_time.style.display = 'flex';
    div_to_time.style.gap = '10px';
    div_to_time.style.alignItems = 'center';
    div_to_time.style.justifyContent = 'center';

    const span_to_colon = document.createElement('span');
    span_to_colon.innerText = ':';
    span_to_colon.style.fontWeight = 'bold';

    div_to_time.appendChild(input_to_time_HH);
    div_to_time.appendChild(span_to_colon);
    div_to_time.appendChild(input_to_time_MM);
    div_to_time.appendChild(select_to_meridiem);

    const btn_go = document.createElement('span');
    btn_go.style.backgroundColor = 'var(--blue)';
    btn_go.style.color = 'white';
    btn_go.style.padding = '10px';
    btn_go.style.textAlign = 'center';
    btn_go.style.height = 'fit-content';
    btn_go.style.borderRadius = '10px';
    btn_go.style.cursor = 'pointer';
    btn_go.innerHTML = 'Go&nbsp;&nbsp;&nbsp;<i class="fa-solid fa-forward"></i>';

/*---------------------------------Employee Actvities Search By Time--------------------------- */
    btn_go.addEventListener('click',   async () => {
        employeeActivityParent.innerHTML = '';
        const time = document.getElementById("filter-with-time").value;
        // console.log(time);

        const from_time = convert(time.split('~')[0]);
        const to_time = convert(time.split('~')[1].trim());
        // console.log(to_time);
        // console.log(from_time);

        let formData = new FormData();
        formData.append("from_time",from_time);
        formData.append("to_time",to_time);

        const searchemployeeActivitiesByTime = await generalFetchPost('/searchemployeeActivitiesByTime', formData);
        // console.log(searchemployeeActivitiesByTime);
        employeeActivityParent.innerHTML  = " "
        if(searchemployeeActivitiesByTime.message == 'No Record Found'){
            employeeActivityParent.innerHTML += `<h2>No Record Found</h2>`
        }else{
            for(let i = 0; i<searchemployeeActivitiesByTime.data.length; i++){
                let span_class;
                
                if( searchemployeeActivitiesByTime.data[i].activity == 'Check-in'){
                    span_class = 'check-in';
                }
                else if(searchemployeeActivitiesByTime.data[i].activity == 'Break-in'){
                    span_class = 'break-in';
                }
                else if(searchemployeeActivitiesByTime.data[i].activity == 'Break-out'){
                    span_class = 'break-out';
                }
                else{
                    span_class = 'check-out';
                }
        
                employeeActivityParent.innerHTML += `
                 <div class="emp-activity-list-item" id="emp-activity">
                    <span class="emp-name" id="emp-name">${searchemployeeActivitiesByTime.data[i].name}</span>
                    <span class=${span_class} id="activity-type">${searchemployeeActivitiesByTime.data[i].activity}</span>
                    <span class="time" id="time">${searchemployeeActivitiesByTime.data[i].time}</span>
                </div>`
            }
        }

        removeTimePopUp();
        
    });

    const icon_close = document.createElement('span');
    icon_close.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    icon_close.style.position = 'absolute';
    icon_close.style.top = '4px';
    icon_close.style.cursor = 'pointer';
    icon_close.style.right = '10px';
    icon_close.style.fontSize = '2em';
    icon_close.style.color = 'var(--blue)';

    icon_close.addEventListener('click', function(){
        document.body.removeChild(div_time_pop_up);
    });

    div_time_pop_up.appendChild(span_from_time);
    div_time_pop_up.appendChild(div_from_time);
    div_time_pop_up.appendChild(span_to_time);
    div_time_pop_up.appendChild(div_to_time);
    div_time_pop_up.appendChild(btn_go);
    div_time_pop_up.appendChild(icon_close);

    document.body.appendChild(div_time_pop_up);

    // setTimeout(() => {
    //     if(document.contains(document.getElementById('div-show-time-pop-up'))){
    //         removeTimePopUp();
    //     }
    // }, 
    // 2 * 1000);

    if(filter_with_time.value){
        filter_time = filter_with_time.value;
    
        const time_arr = filter_time.split(' ~ ');
        const from_arr = time_arr[0].split(':');
        const to_arr = time_arr[1].split(':');
    
        obj_filter_time = {
            from_HH: from_arr[0],
            from_MM: from_arr[1].slice(0,2),
            from_meridiem: from_arr[1].slice(-2),
            to_HH: to_arr[0],
            to_MM: to_arr[1].slice(0,2),
            to_meridiem: to_arr[1].slice(-2),
        };
    
        input_from_time_HH.value = obj_filter_time.from_HH;
        input_from_time_MM.value = obj_filter_time.from_MM;
        if(obj_filter_time.from_meridiem == 'AM'){
            option_from_AM.setAttribute('selected', 'selected');
            option_from_PM.removeAttribute('selected');
        }
        else{
            option_from_PM.setAttribute('selected', 'selected');
            option_from_AM.removeAttribute('selected');
        }
        
        input_to_time_HH.value = obj_filter_time.to_HH;
        input_to_time_MM.value = obj_filter_time.to_MM;
        if(obj_filter_time.to_meridiem == 'AM'){
            option_to_AM.setAttribute('selected', 'selected');
            option_to_PM.removeAttribute('selected');
        }
        else{
            option_to_PM.setAttribute('selected', 'selected');
            option_to_AM.removeAttribute('selected');
        }
    }
}

// This function will convert the time in 24 hrs format
const convert = (time12h) => {
    const [time, modifier] = time12h.split(' ');
  
    let [hours, minutes] = time.split(':');
  
    if (hours === '12') {
      hours = '00';
    }
  
    if (modifier === 'PM') {
      hours = parseInt(hours, 10) + 12;
    }
  
    return `${hours}:${minutes}`;
  }

function numberFormat(num){
    if(num.length == 1){
        return `0${num}`;
    }
    return num;
}

function validateTime(time, limit){
    if(time.length > 2){
        return time.slice(0,2);
    }

    if(parseInt(time) > limit || parseInt(time) < 0){
        return '';
    }

    return time;
}

function updateTime(){
    const input_from_time_HH = document.getElementById('ip-from-time-HH');
    const input_from_time_MM = document.getElementById('ip-from-time-MM');
    const select_from_time = document.getElementById('select-from-meridiem');
    const input_to_time_HH = document.getElementById('ip-to-time-HH');
    const input_to_time_MM = document.getElementById('ip-to-time-MM');
    const select_to_time = document.getElementById('select-to-meridiem');

    input_from_time_HH.value = validateTime(input_from_time_HH.value, 12);
    input_from_time_MM.value = validateTime(input_from_time_MM.value, 59);
    input_to_time_HH.value = validateTime(input_to_time_HH.value, 12);
    input_to_time_MM.value = validateTime(input_to_time_MM.value, 59);

    filter_with_time.value = `${numberFormat(input_from_time_HH.value) || '--'}:${numberFormat(input_from_time_MM.value) || '--'} ${numberFormat(select_from_time.value) || '--'} ~ ${numberFormat(input_to_time_HH.value) || '--'}:${numberFormat(input_to_time_MM.value) || '--'} ${numberFormat(select_to_time.value) || '--'}`;
}

function removeTimePopUp(){
    document.body.removeChild(document.getElementById('div-show-time-pop-up'));
}
