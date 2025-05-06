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

async function getBirthday(page) {
    console.log("Birthday Page is ",page);
    try {
        let birthdayData = await generalFetch(`/getBirthDayOfAll?page=${page}`);
      //  console.log(birthdayData)

        let string = `${birthdayData.profile_pic}`
        let image = (birthdayData.profile_pic) ? string : '/assets/user_icon.png'; 
        // console.log("Birthday ",image);

        let dept = (birthdayData.dept) ? birthdayData.dept : '-';

        if(birthdayData && birthdayData.fname){
            totalBirthday = birthdayData.totalBirthday || 1;

            const card = `<span class="title">Upcoming Birthday</span>
                          <img id="img" src="${image}" alt="User Profile"/>
                          <span class="user-name">${birthdayData.fname} ${birthdayData.lname}</span>
                          <span class="dept" id="dept">${dept}</span>
                          <span class="show-date" id="date">${birthdayData.short_dob}</span>
                          <div class="btn-container">
                            <span class="btn btn-prev" onclick='prev()' ><i class="fa-solid fa-angle-left"></i></span>
                            <span class="btn btn-next" onclick="next()"><i class="fa-solid fa-angle-right"></i></span>
                          </div>`;
            document.getElementById('div-upcoming-birthday').innerHTML = card;
        }else{
          const card = `<span>${birthdayData}</span>`
          document.getElementById('div-upcoming-birthday').innerHTML = card;

        }
    } catch (error) {
        console.log("Error loading birthday data",error);
    }
}


/*------------------------------------Birthday Pagination------------------------------------------ */
async function prev() {
  console.log("I clicked prev button");
  birthdayPage = birthdayPage <=1 ? totalBirthday : birthdayPage -1;
  await getBirthday(birthdayPage);
}

async function next() {
  console.log("I clicked next button");
  birthdayPage = birthdayPage >= totalBirthday ? 1: birthdayPage + 1;
  await getBirthday(birthdayPage);
}

async function getHoliday(holidaypage) {
    try {
        let holidayData = await generalFetch(`/holidaysAll?page=${holidaypage}`)
        if(holidayData && holidayData.holidayAllResult.length>0){
            totalHoliday = holidayData.totalHoliday;
            document.getElementById("holiday_name").innerHTML = holidayData.holidayAllResult[0].holiday
            document.getElementById("holiday_date").innerHTML = holidayData.formattedDate

            let string = `${holidayData.holidayAllResult[0].holiday_image}`
            let image = string
            // console.log("Image is: ",image);
            document.getElementById("holiday_img").style.backgroundImage = `url(${image})`;
            document.getElementById("holiday_img").style.backgroundSize = `100% 100%`;

        }
    } catch (error) {
        console.log("Error loading holiday data",error);
    }
}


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

const div_view_all_holidays = document.querySelector('.div-view-all-holidays.dashboard-more');
const dashboard_more_1 = document.querySelector('.dashboard-more');
const btn_view_all = document.querySelector('.btn-view-all'); 
const btn_go_back = document.querySelector('.btn-go-back');

div_view_all_holidays.style.display = 'none';

btn_view_all.addEventListener('click', async function(){
     const viewholiday = await generalFetch('/viewHolidays')
     console.log(viewholiday);
    cardHtml = ``
    viewholiday.forEach(item => {

        const date = convertDateFormat(item.FormattedDate)

        cardHtml += `<div class="div-holiday-card">
      <span class="span-holiday-name">${item.holiday}</span>
      <span class="span-holiday-date">${date}</span>
    </div>` 
    })

    document.getElementById('div-holidays-list-container').innerHTML = cardHtml
    div_view_all_holidays.style.display = 'flex';
    dashboard_more_1.style.display = 'none';
});

btn_go_back.addEventListener('click', function(){
    div_view_all_holidays.style.display = 'none';
    dashboard_more_1.style.display = 'flex';
});



function convertDateFormat(date) {
    const temp_arr = date.split("/");
  
    const dd = temp_arr[0];
    const mm = temp_arr[1];
    const yyyy = temp_arr[2];
  
    let nth;
  
    if (dd > 3 && dd < 21) {
      nth = `${parseInt(dd)}th`;
    } else if (dd.slice(-1) == 1) {
      nth = `${parseInt(dd)}st`;
    } else if (dd.slice(-1) == 2) {
      nth = `${parseInt(dd)}nd`;
    } else if (dd.slice(-1) == 3) {
      nth = `${parseInt(dd)}rd`;
    } else {
      nth = `${parseInt(dd)}th`;
    }
  
    let month;
  
    switch (mm) {
      case "01":
        month = "January";
        break;
      case "02":
        month = "February";
        break;
      case "03":
        month = "March";
        break;
      case "04":
        month = "April";
        break;
      case "05":
        month = "May";
        break;
      case "06":
        month = "June";
        break;
      case "07":
        month = "July";
        break;
      case "08":
        month = "August";
        break;
      case "09":
        month = "September";
        break;
      case "10":
        month = "October";
        break;
      case "11":
        month = "November";
        break;
      case "12":
        month = "December";
    }
  
    return `${nth} ${month}, ${yyyy}`;
  }
  