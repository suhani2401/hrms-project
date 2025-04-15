const dashboard_main = document.querySelector('.dashboard-main');
const dashboard_activities = document.querySelector('.dashboard-activities');
const dashboard_calendar = document.querySelector('.dashboard-calendar');
const dashboard_more = document.querySelector('.dashboard-more');
const dashboard_more_view_all = document.querySelector('.dashboard-more.div-view-all-holidays');

const tab_today_action =  document.getElementById('tab-today-action');
const tab_activities =  document.getElementById('tab-activities');
const tab_calendar =  document.getElementById('tab-calendar');
const tab_more =  document.getElementById('tab-more');

activateTab(tab_today_action);

function activateTab(tab){
    if(tab == tab_today_action){
        dashboard_main.style.display = 'grid';
        dashboard_activities.style.display = 'none';
        dashboard_calendar.style.display = 'none';
        dashboard_more.style.display = 'none';
        dashboard_more_view_all.style.display = 'none';

        tab_today_action.classList.add('active');
        tab_activities.classList.remove('active');
        tab_calendar.classList.remove('active');
        tab_more.classList.remove('active');
    }
    else if(tab == tab_activities){
        dashboard_activities.style.display = 'flex';
        dashboard_calendar.style.display = 'none';
        dashboard_more.style.display = 'none';
        dashboard_main.style.display = 'none';
        dashboard_more_view_all.style.display = 'none';

        tab_activities.classList.add('active');
        tab_today_action.classList.remove('active');
        tab_calendar.classList.remove('active');
        tab_more.classList.remove('active');
    }
    else if(tab == tab_calendar){
        dashboard_calendar.style.display = 'flex';
        dashboard_activities.style.display = 'none';
        dashboard_more.style.display = 'none';
        dashboard_main.style.display = 'none';
        dashboard_more_view_all.style.display = 'none';

        tab_calendar.classList.add('active');
        tab_today_action.classList.remove('active');
        tab_activities.classList.remove('active');
        tab_more.classList.remove('active');
    }
    else{
        dashboard_more.style.display = 'flex';
        dashboard_activities.style.display = 'none';
        dashboard_calendar.style.display = 'none';
        dashboard_main.style.display = 'none';

        tab_more.classList.add('active');
        tab_today_action.classList.remove('active');
        tab_activities.classList.remove('active');
        tab_calendar.classList.remove('active');
    }
}

tab_today_action.addEventListener('click', function(){
    activateTab(tab_today_action);
});

tab_activities.addEventListener('click', function(){
    activateTab(tab_activities);
});

tab_calendar.addEventListener('click', function(){
    activateTab(tab_calendar);
});

tab_more.addEventListener('click', function(){
    activateTab(tab_more);
});