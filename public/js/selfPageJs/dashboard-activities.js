// const { json } = require("body-parser");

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

let searchData = document.getElementById('filter-with-name').value
console.log("hiii");
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('filter-with-name').addEventListener('input',async(e)=>{

        let formdata = new FormData();
        console.log(e.target.value);
        let str = " "
        str += e.target.value;
        console.log('str is', str);

        formdata.append("name", str)

        console.log('1111111',formdata);

        let data = await generalFetchPost('/searchEmployeeeActivitiesByName',formdata)
        console.log(data);
    })
});

const filter_with_time = document.getElementById('filter-with-time');

filter_with_time.addEventListener('focus', showTimePopUp);

filter_with_time.addEventListener('blur', removeTimePopUp);

function showTimePopUp(){
    const div_time_pop_up = document.createElement('div');
    div_time_pop_up.style.display = 'flex';
    div_time_pop_up.style.flexDirection = 'column';
    div_time_pop_up.style.backgroundColor = 'white';
    // div_time_pop_up.style.color = 'black';
    div_time_pop_up.style.padding = '15px';
    div_time_pop_up.style.borderRadius = '20px';
    div_time_pop_up.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_time_pop_up.style.gap = '15px';
    div_time_pop_up.style.position = 'fixed';
    div_time_pop_up.style.top = filter_with_time.offsetTop + filter_with_time.offsetHeight;
    div_time_pop_up.setAttribute('id','div-show-time-pop-up');

    const input_from_time = document.createElement('input');
    input_from_time.setAttribute('type', 'time');
    // input_from_time.setAttribute('id', 'ip-from-time');
    input_from_time.style.padding = '10px';
    input_from_time.style.borderRadius = '10px';
    input_from_time.style.border = '1px solid var(--blue)';

    input_from_time.addEventListener('change', updateTime);

    const input_to_time = document.createElement('input');
    input_to_time.setAttribute('type', 'time');
    // input_to_time.setAttribute('id', 'ip-to-time');
    input_to_time.style.padding = '10px';
    input_to_time.style.borderRadius = '10px';
    input_to_time.style.border = '1px solid var(--blue)';

    input_to_time.addEventListener('change', updateTime);

    document.body.appendChild(div_time_pop_up);
}

function updateTime(){
    filter_with_time.value = `${input_from_time.value} ~ ${input_to_time.value}`;
}

function removeTimePopUp(){
    document.body.removeChild(document.getElementById('div-show-time-pop-up'));
}

