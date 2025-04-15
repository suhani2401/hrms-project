// const vertical_nav = document.getElementById('vertical-nav');
// const nav_titles = document.querySelectorAll('span.nav-title');

const nav_dashboard = document.getElementById('nav-dashboard');
const nav_attendance = document.getElementById('nav-attendance');
const nav_leaves = document.getElementById('nav-leaves');
const nav_expense_claims = document.getElementById('nav-expense-claims');
const nav_self = document.getElementById('nav-self');
const nav_manager = document.getElementById('nav-manager');
const nav_teams = document.getElementById('nav-teams');
const nav_resignation = document.getElementById('nav-resignation');

document.addEventListener("DOMContentLoaded",async()=>{

    const data = await generalFetch("/fetchProfileData");
    console.log("here",data.company_relations[0].dept);
    if(data.company_relations[0].dept == 'Hr'){
        nav_self.style.display = "block";
        nav_manager.style.display = "block";
    }else{
        // nav_self.style.display = "none";
        // nav_manager.style.display = "none";
        const vertical_nav = document.getElementById('vertical-nav');
        vertical_nav.removeChild(nav_self);
        vertical_nav.removeChild(nav_manager);
    }

})
// const i_dashboard = document.getElementById('i-dashboard');
// const i_hotline = document.getElementById('i-hotline');
// const i_attendance = document.getElementById('i-attendance');
// const i_leaves = document.getElementById('i-leaves');
// const i_expense_claims = document.getElementById('i-expense-claims');

// function mouseOver(){
//     vertical_nav.style.background = 'linear-gradient(to left, var(--green-shadow) 25%, var(--blue-shadow))';

//     nav_titles.forEach(span=>{
//         span.style.opacity = '1';
//         span.style.visibility = 'visible';
//     });
// }

// function mouseOut(){
//     vertical_nav.style.background = 'white';

//     nav_titles.forEach(span=>{
//         span.style.opacity = '0';
//         span.style.visibility = 'hidden';
//     });
// }

// nav_titles.forEach(span=>{
//     span.style.opacity = '0';
//     span.style.visibility = 'hidden';
// });

// vertical_nav.addEventListener('mouseover', mouseOver);
// vertical_nav.addEventListener('mouseout', mouseOut);

nav_dashboard.addEventListener('click', function(){
    window.location.href = '/manager/dashboard';
});
// hr_dashboard ,hr_attendance,hr_leaves,hr_expense_claims,hr_teams

nav_attendance.addEventListener('click', function(){
    window.location.href = '/manager/attendance';
});

nav_leaves.addEventListener('click', function(){
    window.location.href = '/manager/leaves';
});

nav_expense_claims.addEventListener('click', function(){
    window.location.href = '/manager/expense-claims';
});
nav_teams.addEventListener('click', function(){
    window.location.href = '/manager/teams';
});

nav_self.addEventListener('click', function(){
    window.location.href = '/emp/dashboard';
});

nav_manager.addEventListener('click', function(){
    window.location.href = '/manager/dashboard';
});

nav_resignation.addEventListener("click",function(){
    window.location.href = '/manager/resignation'
})