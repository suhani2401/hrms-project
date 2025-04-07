const page_title = document.getElementById('page-title');

page_title.innerText = 'Hotline';

// i_hotline.classList.add('active-nav-item');
// i_attendance.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_hotline.classList.add('active-nav-item');
nav_attendance.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');

document.addEventListener("DOMContentLoaded", async () => {

    // Function to fetch and display data
    const result = await generalFetch('/hotline');
    // console.log(result);

    const tab = document.getElementById('hotline-emp-status-tab');
    tab.innerHTML = `<div class="online">
                        <div class="status-img">
                            <i class="fa-solid fa-users"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Online</span>
                            <span class="status-count">${result.online_length}</span>
                        </div>
                    </div>
                    <div class="on-break">
                        <div class="status-img">
                            <i class="fa-solid fa-mug-hot"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Break</span>
                            <span class="status-count">${result.onBreak_length}</span>
                        </div>
                    </div>
                    <div class="on-wfh">
                        <div class="status-img">
                            <i class="fa-solid fa-house-laptop"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On WFH</span>
                            <span class="status-count">${result.onWFH_length}</span>
                        </div>
                    </div>
                    <div class="offline">
                        <div class="status-img">
                            <i class="fa-solid fa-door-open"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">Offline</span>
                            <span class="status-count">${result.offline_length}</span>
                        </div>
                    </div>
                    <div class="on-leave">
                        <div class="status-img">
                            <i class="fa-solid fa-person-walking-arrow-right"></i>
                        </div>
                        <div class="hotline-status">
                            <span class="status-name">On Leave</span>
                            <span class="status-count">${result.onLeave_length}</span>
                        </div>
                    </div>`;
    
    const card = document.getElementById('hotline-cards-list');

    const card_data = result.allUserData;
    // console.log(card_data);
    
    // console.log(card_data[2].cur_status);
    let i = 0;
    card_data.forEach(ele => {
        const profile = (ele.profile_pic) ? ele.profile_pic : '/uploads/image.png';

        
        card.innerHTML += `<div class="hotline-card">
                                <span class="status" id="${ele.cur_status}${i}"></span>
                                <img src="${profile}" alt="">
                                <span class="department">${ele.dept}</span>
                                <h3>${ele.fname} ${ele.lname}</h3>
                                <span class="designation">${ele.designation}</span>
                            </div>`
        const id = document.getElementById(`${ele.cur_status}${i}`).getAttribute('id', `${ele.cur_status}${i}`)
        console.log(id);
        
        if (id.includes("Offline")) {            
            document.getElementById(`${id}`).innerHTML = '<i class="fa-solid fa-circle" id="circle" style="color: var(--l-black); font-size: 0.8em;"></i>'
            document.getElementById(`${id}`).innerHTML += 'Offline';
        }
        else if (id.includes("OnBreak")) {
            document.getElementById(`${id}`).innerHTML = '<i class="fa-solid fa-circle" id="circle" style="color: var(--blue); font-size: 0.8em;"></i>'
            document.getElementById(`${id}`).innerHTML += 'OnBreak';
        }
        else if (id.includes("OnLeave")) {
            document.getElementById(`${id}`).innerHTML = '<i class="fa-solid fa-circle" id="circle" style="color: var(--red); font-size: 0.8em;"></i>'
            document.getElementById(`${id}`).innerHTML += 'OnLeave';
        }
        else {
            document.getElementById(`${id}`).innerHTML = '<i class="fa-solid fa-circle" id="circle" style="color: var(--green); font-size: 0.8em;"></i>'
            document.getElementById(`${id}`).innerHTML += 'Online';
        }
        i++
    });
});