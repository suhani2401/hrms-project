function checkout_popup(){
    const div_msg = document.createElement('div');
    div_msg.style.display = 'flex';
    div_msg.style.flexDirection = 'column';
    div_msg.style.position = 'fixed';
    div_msg.style.top = '50%';
    div_msg.style.left = '50%';
    div_msg.style.transform = 'translate(-50%, -50%)';
    div_msg.style.backgroundColor = 'white';
    div_msg.style.alignItems = 'center';
    div_msg.style.justifyContent = 'center';
    div_msg.style.padding = '20px';
    div_msg.style.borderRadius = '20px';
    div_msg.style.border = '1px solid var(--blue)';
    div_msg.style.gap = '20px';
    div_msg.style.zIndex = '102';
    div_msg.style.fontSize = '1.5em';
    div_msg.style.width = '40%';
    div_msg.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_msg.classList.add('div-confirm');
    div_msg.setAttribute('id','div-checkout-box');

    const span_title = document.createElement('span');
    span_title.innerText = 'Checkout Time';
    span_title.style.color = 'var(--blue)';
    span_title.style.fontWeight = 'bold';
    span_title.style.width = '100%';
    span_title.style.textDecoration = 'underline';
    span_title.style.textDecorationColor = 'var(--l-blue)';
    span_title.style.textDecorationThickness = '2.5px';
    span_title.style.textAlign = 'center';

    const div_controls_container = document.createElement('div');
    div_controls_container.style.display = 'flex';
    div_controls_container.style.gap = '20px';

    const prompt_time = document.createElement('input');
    prompt_time.style.padding = '10px 20px';
    prompt_time.style.borderRadius = '10px';
    prompt_time.style.border = '1px solid var(--blue)';
    prompt_time.style.fontSize = '1em';
    prompt_time.style.textAlign = 'center';
    prompt_time.setAttribute('type','time');
    prompt_time.setAttribute('id','checkout-time');

    prompt_time.addEventListener('focus', function(){
        prompt_time.style.outline = 'none';
        prompt_time.style.border = '2px solid var(--green)';
    });

    prompt_time.addEventListener('blur', function(){
        prompt_time.style.border = '1px solid var(--blue)';
    });

    const btn_submit = document.createElement('span');
    btn_submit.style.backgroundColor = 'var(--green)';
    btn_submit.style.color = 'white';
    btn_submit.style.padding = '10px 20px';
    btn_submit.style.borderRadius = '10px';
    btn_submit.style.cursor = 'pointer';
    btn_submit.style.fontWeight = 'bold';
    btn_submit.style.textAlign = 'center';
    btn_submit.innerText = 'Submit';
    btn_submit.setAttribute('id','submitButton');

    btn_submit.addEventListener('click', handleClick)

    div_controls_container.appendChild(prompt_time);
    div_controls_container.appendChild(btn_submit);

    const span_msg = document.createElement('span');
    span_msg.innerText = 'Please confirm checkout time of previous working day';
    span_msg.style.color = 'var(--blue)';
    span_msg.style.marginBottom = '10px';
    span_msg.style.textAlign = 'center';

    div_msg.appendChild(span_title);
    div_msg.appendChild(span_msg);
    div_msg.appendChild(div_controls_container);
    document.body.appendChild(div_msg);

    document.querySelectorAll('body > *:not(.div-confirm)').forEach(elem=>{
        elem.style.filter = 'blur(3px)';
        elem.style.pointerEvents = 'none';
        elem.style.userSelect = 'none';
    });
}

function removePromptBox(div){
    document.body.removeChild(div);
    document.querySelectorAll('body > *').forEach(elem=>{
        elem.style.filter = 'blur(0)';
        elem.style.pointerEvents = 'initial';
        elem.style.userSelect = 'initial';
    });
}

async function handleClick(){
    const ip_time = document.getElementById('checkout-time');
    if(ip_time.value){
        //showMsg('Success', 'Checkout time inserted');
        removePromptBox(document.getElementById('div-checkout-box'));
        const time = ip_time.value;
        let meridiem;

        let HH = time.split(':')[0];
        let MM = time.split(':')[1];

        if(HH > 12){
            HH -= 12;
            meridiem = 'PM';
        }
        else{
            meridiem = 'AM';
        }
        const checkOutTime = `${HH}:${MM} ${meridiem}`;

        let result =await getData('/check-out',checkOutTime);
        //showMsg('Success', 'Checkout time inserted');

        console.log("result......");

        if(result.statusCode == 400){
            showMsg('Error', result.message);

            document.querySelector('.btn-break-in').style.pointerEvents = 'none'
            document.querySelector('.btn-break-in').style.background = 'var(--l-blue)'
            document.querySelector('.btn-break-out').style.background = 'var(--l-blue)'
            document.querySelector('.btn-break-out').style.pointerEvents = 'none'
            document.querySelector('.btn-check-in').style.background = 'var(-l--green)';
            document.querySelector('.btn-check-in').style.pointerEvents = 'none'
            document.querySelector('.btn-check-out').style.background = 'var(--red)'
            document.querySelector('.btn-check-out').style.pointerEvents = 'none'
        }

        if(result.statusCode == 200){
            const attendanceResult = await generalFetch('/attendance');

            const isEmpJustCheckIn = attendanceResult?.isEmpJustCheckIn;

            if(isEmpJustCheckIn == 0){
                document.querySelector('.btn-break-in').style.pointerEvents = 'none'
                document.querySelector('.btn-break-in').style.background = 'var(--l-blue)'
                document.querySelector('.btn-break-out').style.background = 'var(--l-blue)'
                document.querySelector('.btn-break-out').style.pointerEvents = 'none'
                document.querySelector('.btn-check-in').style.background = 'var(--green)';
                document.querySelector('.btn-check-in').style.pointerEvents = 'auto'
                document.querySelector('.btn-check-out').style.background = 'var(--red)'
                document.querySelector('.btn-check-out').style.pointerEvents = 'none'
            }
            showMsg('Success', 'Checkout time inserted');
        }
        //location.reload();

    }
    else{
        showMsg('Error', 'Please insert checkout time');
    }
}

document.addEventListener('keypress', function(e){
    if(document.contains(document.getElementById('div-checkout-box')) && e.key == 'Enter'){
        handleClick();
    }
});