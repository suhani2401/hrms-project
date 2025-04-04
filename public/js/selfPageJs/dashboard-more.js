document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("tab-more")
        .addEventListener("click", async (event) => {
            // console.log("Hello...I am in more tab");
            // console.log();

            let birthdayData = await generalFetch(`/getBirthDayOfAll`)
            let holidayData = await generalFetch(`/holidaysAll`)

            document.getElementById("name").innerHTML = birthdayData.fname +" "+ birthdayData.lname
            document.getElementById("dept").innerHTML = birthdayData.dept
            document.getElementById("date").innerHTML = birthdayData.short_dob
            document.getElementById("holiday_name").innerHTML = holidayData[0].holiday
            document.getElementById("holiday_date").innerHTML = holidayData[0].FormattedDate
        });

})