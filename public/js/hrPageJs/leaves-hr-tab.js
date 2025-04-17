const calendar_dashboard = document.querySelector('.dashboard-calendar');
const leave_list = document.querySelector('.dashboard-list');


const tab_listing = document.getElementById('tab-listing');
const calender = document.getElementById('tab-calender');


activateTab(tab_listing);

function activateTab(tab) {
    if (tab == tab_listing) {
        calendar_dashboard.style.display = "none"
        leave_list.style.display = "flex"

        tab_listing.classList.add('active');
        calender.classList.remove('active');
        document.getElementById("add_btn").style.display = "none"
    }
    else if (tab == calender) {
        calendar_dashboard.style.display = "flex"
        leave_list.style.display = "none"

        tab_listing.classList.remove('active');
        calender.classList.add('active');
        document.getElementById("add_btn").style.display = "block"

    }

}

tab_listing.addEventListener('click', function () {
    activateTab(tab_listing);
});

calender.addEventListener('click', function () {
    activateTab(calender);
});

