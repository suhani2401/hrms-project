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
})

