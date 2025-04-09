let employeeActivityParent = document.getElementById('emp-activity-list')

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("tab-activities").addEventListener("click",async()=>{
        let activitiesData = await generalFetch(`/employeeActivities`)

        for(let i = 0; i<activitiesData.length; i++){
            let span_class;

            if( activitiesData[i].activity == 'Check-in'){
                span_class = 'checked-in';
            }
            else if(activitiesData[i].activity == 'Break-in'){
                span_class = 'break-in';
            }
            else if(activitiesData[i].activity == 'Break-out'){
                span_class = 'break-out';
            }
            else{
                span_class = 'checked-out';
            }

            employeeActivityParent.innerHTML += `
             <div class="emp-activity-list-item" id="emp-activity">
                <span class="emp-name" id="emp-name">${activitiesData[i].name}</span>
                <span class=${span_class} id="activity-type">${activitiesData[i].activity}</span>
                <span class="time" id="time">${activitiesData[i].time}</span>
            </div>`
        }
    })
})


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

    for(let i = 0; i<result.data.length; i++){
        let span_class;

        if( result.data[i].activity == 'Check-in'){
            span_class = 'checked-in';
        }
        else if(result.data[i].activity == 'Break-in'){
            span_class = 'break-in';
        }
        else if(result.data[i].activity == 'Break-out'){
            span_class = 'break-out';
        }
        else{
            span_class = 'checked-out';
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

filter_with_time.addEventListener('focus', showTimePopUp);

filter_with_time.addEventListener('blur', removeTimePopUp);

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
    div_time_pop_up.style.top = '10px';
    div_time_pop_up.style.right = '10px';
    div_time_pop_up.style.zIndex = '103';
    div_time_pop_up.style.width = '300px';
    // div_time_pop_up.style.top = filter_with_time.offsetTop + filter_with_time.offsetHeight;
    div_time_pop_up.setAttribute('id','div-show-time-pop-up');

    const span_from_time = document.createElement('span');
    span_from_time.innerText = 'From:';
    span_from_time.style.color = 'var(--blue);'
    span_from_time.style.fontWeight = 'bold;'
    span_from_time.style.fontSize = '1em';

    const span_to_time = document.createElement('span');
    span_to_time.innerText = 'To:';
    span_to_time.style.color = 'var(--blue);'
    span_to_time.style.fontWeight = 'bold;'
    span_to_time.style.fontSize = '1em';

    const input_from_time = document.createElement('input');
    input_from_time.setAttribute('type', 'time');
    // input_from_time.setAttribute('id', 'ip-from-time');
    input_from_time.style.padding = '10px';
    input_from_time.style.borderRadius = '10px';
    input_from_time.style.border = '1px solid var(--blue)';
    input_from_time.style.width = '100%';

    input_from_time.addEventListener('change', updateTime);

    const input_to_time = document.createElement('input');
    input_to_time.setAttribute('type', 'time');
    // input_to_time.setAttribute('id', 'ip-to-time');
    input_to_time.style.padding = '10px';
    input_to_time.style.borderRadius = '10px';
    input_to_time.style.border = '1px solid var(--blue)';
    input_to_time.style.width = '100%';

    input_to_time.addEventListener('change', updateTime);

    const btn_go = document.createElement('span');
    btn_go.style.backgroundColor = 'var(--blue)';
    btn_go.style.color = 'white';
    btn_go.style.padding = '10px';
    btn_go.style.textAlign = 'center';
    btn_go.style.height = 'fit-content';
    btn_go.style.borderRadius = '50px';
    btn_go.innerHTML = 'Go <i class="fa-solid fa-forward"></i>';

    div_time_pop_up.appendChild(span_from_time);
    div_time_pop_up.appendChild(input_from_time);
    div_time_pop_up.appendChild(span_to_time);
    div_time_pop_up.appendChild(input_to_time);
    div_time_pop_up.appendChild(btn_go);

    document.body.appendChild(div_time_pop_up);
}

function updateTime(){
    filter_with_time.value = `${input_from_time.value} ~ ${input_to_time.value}`;
}

function removeTimePopUp(){
    if(!document.contains(document.getElementById('div-show-time-pop-up'))){
        document.body.removeChild(document.getElementById('div-show-time-pop-up'));
    }
}