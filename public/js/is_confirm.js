function is_confirm(msg){
    return new Promise((resolve, reject)=>{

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
        div_msg.style.width = '30%';
        div_msg.style.boxShadow = '0 0 3px 3px var(--shadow)';
        div_msg.classList.add('div-confirm');
    
        const span_title = document.createElement('span');
        span_title.innerText = 'Confirm';
        span_title.style.color = 'var(--blue)';
        span_title.style.fontWeight = 'bold';
        span_title.style.width = '100%';
        span_title.style.textDecoration = 'underline';
        span_title.style.textDecorationColor = 'var(--l-blue)';
        span_title.style.textDecorationThickness = '2.5px';
        span_title.style.textAlign = 'center';
    
        const div_btn_container = document.createElement('div');
        div_btn_container.style.display = 'flex';
        div_btn_container.style.gap = '20px';
    
        const btn_yes = document.createElement('span');
        btn_yes.style.backgroundColor = 'var(--green)';
        btn_yes.style.color = 'white';
        btn_yes.style.padding = '10px 20px';
        btn_yes.style.borderRadius = '10px';
        btn_yes.style.cursor = 'pointer';
        btn_yes.style.fontWeight = 'bold';
        btn_yes.style.textAlign = 'center';
        btn_yes.innerText = 'Yes';
    
        btn_yes.addEventListener('click', function(){
            removeConfirmBox(div_msg);
            resolve(true);
        })
    
        const btn_no = document.createElement('span');
        btn_no.style.backgroundColor = 'var(--red)';
        btn_no.style.color = 'white';
        btn_no.style.padding = '10px 20px';
        btn_no.style.borderRadius = '10px';
        btn_no.style.cursor = 'pointer';
        btn_no.style.fontWeight = 'bold';
        btn_no.style.textAlign = 'center';
        btn_no.innerText = 'No';
    
        btn_no.addEventListener('click', function(){
            removeConfirmBox(div_msg);
            reject(false);
        })
    
        div_btn_container.appendChild(btn_yes);
        div_btn_container.appendChild(btn_no);
    
        const span_msg = document.createElement('span');
        span_msg.innerText = msg;
        span_msg.style.color = 'var(--blue)';
        span_msg.style.marginBottom = '10px';
    
        div_msg.appendChild(span_title);
        div_msg.appendChild(span_msg);
        div_msg.appendChild(div_btn_container);
        document.body.appendChild(div_msg);
    
        document.querySelectorAll('body > *:not(.div-confirm)').forEach(elem=>{
            elem.style.filter = 'blur(3px)';
            elem.style.pointerEvents = 'none';
            elem.style.userSelect = 'none';
        });
    });
}

function removeConfirmBox(div){
    document.body.removeChild(div);
    document.querySelectorAll('body > *').forEach(elem=>{
        elem.style.filter = 'blur(0)';
        elem.style.pointerEvents = 'initial';
        elem.style.userSelect = 'initial';
    });
}