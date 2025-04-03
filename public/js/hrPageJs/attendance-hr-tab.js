const attendance_hr_edit = document.querySelector('.attendance-hr-edit-action');
const attendance_hr_listing = document.querySelector('.attendance-hr-main-listing');


const tab_listing = document.getElementById('tab-listing');
const tab_edit_action = document.getElementById('tab-edit-action');


activateTab(tab_listing);

function activateTab(tab) {
    if (tab == tab_listing) {
        attendance_hr_listing.style.display = "flex"
        attendance_hr_edit.style.display = "none"
        tab_listing.classList.add('active');
        tab_edit_action.classList.remove('active');

    }
    else if (tab == tab_edit_action) {
        attendance_hr_listing.style.display = "none"
        attendance_hr_edit.style.display = "flex"

        tab_listing.classList.remove('active');
        tab_edit_action.classList.add('active');
    }

}

tab_listing.addEventListener('click', function () {
    activateTab(tab_listing);
});

tab_edit_action.addEventListener('click', function () {
    activateTab(tab_edit_action);
});

