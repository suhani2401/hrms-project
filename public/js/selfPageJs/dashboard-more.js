let birthdayPage = 1;
let totalBirthday = 0;

let holidayPage = 1;
let totalHoliday = 0;

document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("tab-more")
        .addEventListener("click", async (event) => {
            await getBirthday(birthdayPage);
            await getHoliday(holidayPage);
        });
})

/*------------------------------------Birthday Pagination------------------------------------------ */
document.getElementById("birthday-prev").addEventListener("click",async()=>{
    console.log("I clicked prev button");
    birthdayPage = birthdayPage <=1 ? totalBirthday : birthdayPage -1;
    await getBirthday(birthdayPage);
}) 

document.getElementById("birthday-next").addEventListener("click",async()=>{
    console.log("I clicked next button");
    birthdayPage = birthdayPage >= totalBirthday ? 1: birthdayPage + 1;
    await getBirthday(birthdayPage);
})

/*-------------------------------------Holiday Pagination------------------------------------------ */
document.getElementById("holiday-prev").addEventListener("click",async()=>{
    console.log("I clicked holiday prev button");
    console.log("Total holiday ",totalHoliday);
    holidayPage = holidayPage <=1 ? totalHoliday : holidayPage -1;
    console.log("While prev clicked",holidayPage);
    await getHoliday(holidayPage);
}) 

document.getElementById("holiday-next").addEventListener("click",async()=>{
    console.log("I clicked holiday next button");
    console.log('th',totalHoliday);
    console.log('hp',holidayPage);
    holidayPage = holidayPage >= totalHoliday ? 1: holidayPage + 1;
    console.log("While next clicked",holidayPage);
    await getHoliday(holidayPage);
})

async function getBirthday(page) {
    console.log("Birthday Page is ",page);
    try {
        let birthdayData = await generalFetch(`/getBirthDayOfAll?page=${page}`)
        if(birthdayData && birthdayData.fname){
            totalBirthday = birthdayData.totalBirthday || 1;
            document.getElementById("name").innerHTML = birthdayData.fname +" "+ birthdayData.lname
            // document.getElementById("dept").innerHTML = birthdayData.dept
            document.getElementById("date").innerHTML = birthdayData.short_dob
            if(birthdayData.dept){
                document.getElementById("dept").innerHTML = birthdayData.dept
            }else{
                document.getElementById("dept").innerHTML = '-'
            }
        }
    } catch (error) {
        console.log("Error loading birthday data",error);
    }
}

async function getHoliday(holidaypage) {
    try {
        let holidayData = await generalFetch(`/holidaysAll?page=${holidaypage}`)
        if(holidayData && holidayData.holidayAllResult.length>0){
            totalHoliday = holidayData.totalHoliday;
            document.getElementById("holiday_name").innerHTML = holidayData.holidayAllResult[0].holiday
            document.getElementById("holiday_date").innerHTML = holidayData.formattedDate

            let string = `${holidayData.holidayAllResult[0].holiday_image}`
            let image = string.slice(6)
            // console.log("Image is: ",image);
            document.getElementById("holiday_img").style.backgroundImage = `url(${image})`;
            document.getElementById("holiday_img").style.backgroundSize = `100% 100%`;

        }
    } catch (error) {
        console.log("Error loading holiday data",error);
    }
}

const div_view_all_holidays = document.querySelector('.div-view-all-holidays.dashboard-more');
const dashboard_more_1 = document.querySelector('.dashboard-more');
const btn_view_all = document.querySelector('.btn-view-all');
const btn_go_back = document.querySelector('.btn-go-back');

div_view_all_holidays.style.display = 'none';

btn_view_all.addEventListener('click', function(){
    div_view_all_holidays.style.display = 'flex';
    dashboard_more_1.style.display = 'none';
});

btn_go_back.addEventListener('click', function(){
    div_view_all_holidays.style.display = 'none';
    dashboard_more_1.style.display = 'flex';
});