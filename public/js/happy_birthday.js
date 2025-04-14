function happyBirthday(name){
    const div_birthday_popup = document.createElement('div');
    div_birthday_popup.style.display = 'flex';
    div_birthday_popup.style.flexDirection = 'column';
    div_birthday_popup.style.borderRadius = '20px';
    div_birthday_popup.style.width = '750px';
    div_birthday_popup.style.height = 'fit-content';
    div_birthday_popup.style.position = 'fixed';
    div_birthday_popup.style.top = '50%';
    div_birthday_popup.style.left = '50%';
    div_birthday_popup.style.zIndex = '104';
    div_birthday_popup.style.transform = 'translate(-50%, -50%)';
    div_birthday_popup.style.boxShadow = '0 0 20px 3px var(--l-blue)';
    div_birthday_popup.style.backgroundColor = 'white';
    div_birthday_popup.classList.add('happy-birthday-popup');

    const img = document.createElement('img');
    img.src = '../assets/happy_birthday.gif';
    img.style.width = '100%';
    img.style.height = '420px';
    // img.style.opacity = '0.7';
    img.style.borderRadius = '20px 20px 0 0';
    
    const bg = document.createElement('img');
    bg.style.width = '100%';
    bg.style.height = '100%';
    bg.style.opacity = '0.7';
    bg.style.position = 'fixed';
    bg.style.top = '0';
    bg.style.left = '0';
    bg.style.zIndex = '103';
    bg.src = '../assets/birthday_bg.gif';
    bg.classList.add('birthday-bg');

    const span_emp_name = document.createElement('span');
    span_emp_name.innerText = name.toUpperCase();
    span_emp_name.style.fontWeight = 'bold';
    span_emp_name.style.fontSize = '2.5em';
    span_emp_name.style.color = 'var(--blue)';
    span_emp_name.style.width = '100%';
    span_emp_name.style.textAlign = 'center';

    // const span_happy_emoji = document.createElement('span');
    // span_happy_emoji.innerHTML = '<i class="fa-solid fa-face-smile"></i>';
    // span_happy_emoji.style.color = 'var(--green)';
    // span_happy_emoji.style.fontSize = '2.3em';
    // span_happy_emoji.style.position = 'absolute';
    // span_happy_emoji.style.bottom = '7px';
    // span_happy_emoji.style.right = '10px';
    // span_happy_emoji.style.cursor = 'pointer';

    bg.addEventListener('click', closeBirthdayPopup);

    div_birthday_popup.appendChild(img);
    div_birthday_popup.appendChild(span_emp_name);
    // div_birthday_popup.appendChild(span_happy_emoji);

    document.body.appendChild(div_birthday_popup);
    document.body.appendChild(bg);

    document.querySelectorAll('body > *:not(.happy-birthday-popup, .birthday-bg)').forEach(elem=>{
        elem.style.filter = 'blur(5px)';
        elem.style.userSelect = 'none';
        elem.style.pointerEvents = 'none';
    });
}

function closeBirthdayPopup(){
    document.body.removeChild(document.querySelector('.happy-birthday-popup'));
    document.body.removeChild(document.querySelector('.birthday-bg'));

    document.querySelectorAll('body > *:not(.happy-birthday-popup, .birthday-bg)').forEach(elem=>{
        elem.style.filter = 'blur(0)';
        elem.style.userSelect = 'initial';
        elem.style.pointerEvents = 'initial';
    });
}