const current_date = document.querySelector('.current-date');
const current_time = document.querySelector('.current-time');

const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});

const date_to_show = current_date_time.split(',')[0];
current_date.innerText = date_to_show;


setInterval(()=>{
    const current_date_time = new Date(Date.now()).toLocaleString('en-IN', {timeZone: 'Asia/Calcutta'});
    const time_to_show = current_date_time.split(',')[1].toUpperCase();
    current_time.innerText = time_to_show;
}, 1000);