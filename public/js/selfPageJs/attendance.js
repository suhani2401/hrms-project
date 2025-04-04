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



async function getData(user_id, duration) {
   try {
     const response = await fetch(`/attendance/summary/${user_id}/${duration}`);
     if (!response.ok) {
        throw new Error(`Response Status: ${response.status}`)
     }
   } catch (error) {
        console.log(error);
   }
}