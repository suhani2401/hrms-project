const user_box = document.querySelector('.user-box');
const nav_logo = document.getElementById('nav-logo');

nav_logo.addEventListener('click', function(){
    window.location.href = './dashboard';
});

function setCSS(span) {
    span.style.display = 'flex';
    span.style.gap = '15px';
    span.style.alignItems = 'center';
    span.style.cursor = 'pointer';
    span.style.zIndex = '3';
    span.style.padding = '10px';
    span.style.borderRadius = '10px';

    span.addEventListener('mouseover', function () {
        span.style.backgroundColor = 'var(--tab-bg)';
    });

    span.addEventListener('mouseout', function () {
        span.style.backgroundColor = 'white';
    });
}

let div_profile_open = null;

user_box.addEventListener('click', function (event) {
    if (div_profile_open) {
        removeProfileMenu();
        return;
    }

    div_profile_open = document.createElement('div');
    div_profile_open.classList.add('div-profile-open');
    div_profile_open.style.backgroundColor = 'white';
    div_profile_open.style.padding = '10px';
    div_profile_open.style.boxShadow = '0 0 2px 2px var(--shadow)';
    div_profile_open.style.display = 'flex';
    div_profile_open.style.flexDirection = 'column';
    div_profile_open.style.position = 'fixed';
    div_profile_open.style.top = '104px';
    div_profile_open.style.zIndex = '200';
    div_profile_open.style.right = '3.5vw';
    div_profile_open.style.justifyContent = 'center';
    div_profile_open.style.borderRadius = '10px';

    const span_title_profile = document.createElement('span');
    setCSS(span_title_profile);
    span_title_profile.addEventListener('click', function () {
        window.location.href = './profile';
    });
    span_title_profile.innerHTML = '<i class="fa-regular fa-user"></i> Profile';

    const span_change_password = document.createElement('span');
    setCSS(span_change_password);
    span_change_password.addEventListener('click', function () {
        window.location.href = './change-password';
    });
    span_change_password.innerHTML = '<i class="fa-solid fa-pencil"></i> Change Password';

    const hr = document.createElement('hr');
    hr.style.width = '100%';
    // hr.style.backgroundColor = 'var(--shadow)';
    hr.style.margin = '2px 0';
    hr.style.opacity = '0.3';

    const span_log_out = document.createElement('span');
    setCSS(span_log_out);
    span_log_out.innerHTML = '<i class="fa-solid fa-right-from-bracket" ></i> Log Out';

    span_log_out.addEventListener("click", async() => {
        await generalFetch('/logOut');
        location.reload()
        window.location.href = "/login";
    })

    const span_up_arr = document.createElement('span');
    span_up_arr.innerHTML = '<i class="fa-solid fa-up-long"></i>';
    span_up_arr.style.position = 'absolute';
    span_up_arr.style.top = '-10%';
    span_up_arr.style.left = '45%';
    span_up_arr.style.fontSize = '2em';
    span_up_arr.style.color = 'white';

    div_profile_open.appendChild(span_title_profile);
    div_profile_open.appendChild(span_change_password);
    div_profile_open.appendChild(hr);
    div_profile_open.appendChild(span_log_out);
    div_profile_open.appendChild(span_up_arr);

    document.body.appendChild(div_profile_open);

    setTimeout(() => {
        document.addEventListener('click', handleOutsideClick);
    }, 0);
});

function removeProfileMenu() {
    if (div_profile_open) {
        document.body.removeChild(div_profile_open);
        div_profile_open = null;
        document.removeEventListener('click', handleOutsideClick);
    }
}

function handleOutsideClick(event) {
    if (!user_box.contains(event.target) && !div_profile_open.contains(event.target)) {
        removeProfileMenu();
    }
}

document.addEventListener("DOMContentLoaded", async() => {
    let userBoxDiv = document.getElementById('user-box');

    const data = await generalFetch('/fetchProfileData')
    console.log("data is ",data);

    userBoxDiv.innerHTML += `<span class="profile-img" id='profile-img'>
            <i class="fa-solid fa-user"></i>
        </span>
        <span class="user-name user-info" id="user-name">
            ${data.basic_info[0].fname} ${data.basic_info[0].lname}
        </span>
        <span class="user-email user-info" id="user-email">
            ${data.basic_info[0].email}
        </span>`
        if(data.document[0].profile_pic != '-' && data.document[0].profile_pic != null){
            document.getElementById('profile-img').innerHTML = `<img src="${data.document[0].profile_pic}"/>`;
        }
        // else{
        //     document.getElementById('profile-img').innerHTML = `<img src="../../../assets/user_icon.png"/>`;

        // }
});

if(window.location.pathname.endsWith('/edit-profile')){
    document.getElementById('page-title').innerText = 'Edit Profile';
}

if(window.location.pathname.endsWith('/profile')){
    document.getElementById('page-title').innerText = 'Profile';
}