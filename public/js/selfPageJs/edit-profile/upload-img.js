const profile_img = document.getElementById('profile_pic');
const show_img = document.getElementById('show-img');
const btn_remove = document.querySelector('.btn-remove');

btn_remove.addEventListener('click', async function(){
    removeFile('profile_pic');
    await getProfileData();
    
    show_img.src = "../../../assets/user_icon.png";
    profile_img.value = '';
});

show_img.src = "../../../assets/user_icon.png";
show_img.style.backgroundColor = "white";

profile_img.addEventListener('change', function(){
    const file = profile_img.files[0];
    
    if(['jpg', 'jpeg', 'png'].includes(file.type.split('/')[1])){
        const file_reader = new FileReader();
        file_reader.readAsDataURL(file);

        file_reader.onload = function () {
            show_img.src = file_reader.result;
        }
    }
    else{
        show_img.src = "../../../assets/user_icon.png";
    }
});