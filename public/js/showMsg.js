function showMsg(title, msg=null){
    const div_msg = document.createElement('div');
    div_msg.style.display = 'flex';
    div_msg.style.flexDirection = 'column';
    div_msg.style.position = 'fixed';
    div_msg.style.top = '20px';
    div_msg.style.backgroundColor = 'white';
    div_msg.style.alignItems = 'center';
    div_msg.style.justifyContent = 'center';
    div_msg.style.border = '1px solid var(--blue)';
    div_msg.style.padding = '10px';
    div_msg.style.borderRadius = '10px';
    div_msg.style.gap = '10px';
    div_msg.style.width = '500px';
    div_msg.style.margin = 'auto';
    div_msg.style.zIndex = '101';
    div_msg.classList.add('div-show-msg-box');
    div_msg.style.boxShadow = '0 0 3px 3px var(--shadow)';
    div_msg.style.right = 'calc(50% - 250px)';
    div_msg.style.fontSize = '1.5em';

    const span_title = document.createElement('span');
    span_title.innerText = title;
    span_title.style.color = 'var(--blue)';
    span_title.style.fontWeight = 'bold';
    span_title.style.textDecoration = 'underline';
    span_title.style.textDecorationColor = 'var(--l-blue)';
    span_title.style.textDecorationThickness = '3px';
    span_title.style.fontSize = '1em';
    span_title.style.textTransform = 'capitalize';

    const span_msg = document.createElement('span');
    span_msg.innerText = msg;
    span_msg.style.color = 'var(--blue)';
    span_msg.style.marginBottom = '10px';
    span_msg.style.fontSize = '1em';
    span_msg.style.textAlign = 'center';
    // span_msg.style.textTransform = 'capitalize';

    const div_line = document.createElement('div');
    div_line.style.width = '100%';
    div_line.style.position = 'absolute';
    div_line.style.bottom = '0';
    div_line.style.left = '0';

    const blue_line = document.createElement('div');
    blue_line.style.backgroundColor = 'var(--blue)';
    blue_line.style.width = '0';
    blue_line.style.height = '7px';
    blue_line.style.borderRadius = '0 0 0 10px';

    div_line.appendChild(blue_line);

    let perct = 10;

    const interval = setInterval(()=>{
        perct += 10;
        blue_line.style.width = `${perct}%`;
        console.log(blue_line.style.width);
        if(perct == 100){
            blue_line.style.borderRadius = '0 0 10px 10px';
        }
    }, 200);

    div_msg.appendChild(span_title);
    div_msg.appendChild(span_msg);
    div_msg.appendChild(div_line);

    document.querySelectorAll('.div-show-msg-box').forEach(elem=>{
        document.body.removeChild(elem);
    });

    document.body.appendChild(div_msg);

    setTimeout(()=>{
        document.body.removeChild(div_msg);
        clearInterval(interval);
    }, 2000);
}