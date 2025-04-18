const basic_info = document.querySelector('.basic-info');
const contact_info = document.querySelector('.contact-info');
const documents = document.querySelector('.documents');
const social_network = document.querySelector('.social-network');

const tab_basic_info = document.getElementById('tab-basic-info');
const tab_contact_info = document.getElementById('tab-contact-info');
const tab_documents = document.getElementById('tab-documents');
const tab_social_network = document.getElementById('tab-social-network');

const btn_next_basic_info = document.querySelector('.btn-next-basic-info');
const btn_contact_basic_info = document.querySelector('.btn-next-contact-info');
const btn_documents = document.querySelector('.btn-next-documents');

activateTab(tab_basic_info);

function activateTab (tab)
{
    if (tab == tab_basic_info)
    {
        basic_info.style.display = 'flex';
        contact_info.style.display = 'none';
        documents.style.display = 'none';
        social_network.style.display = 'none';

        tab_basic_info.classList.add('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if (tab == tab_contact_info)
    {
        contact_info.style.display = 'flex';
        documents.style.display = 'none';
        basic_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_contact_info.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if (tab == tab_documents)
    {
        documents.style.display = 'flex';
        basic_info.style.display = 'none';
        contact_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_documents.classList.add('active');
        tab_contact_info.classList.remove('active');
        tab_basic_info.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else
    {
        social_network.style.display = 'flex';
        contact_info.style.display = 'none';
        basic_info.style.display = 'none';
        documents.style.display = 'none';

        tab_social_network.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
    }
}

tab_basic_info.addEventListener('click', function ()
{
    activateTab(tab_basic_info);
});

btn_next_basic_info.addEventListener('click', function ()
{
    activateTab(tab_contact_info);
});

tab_contact_info.addEventListener('click', function ()
{
    activateTab(tab_contact_info);
});

btn_contact_basic_info.addEventListener('click', function ()
{
    activateTab(tab_documents);
});

tab_documents.addEventListener('click', function ()
{
    activateTab(tab_documents);
});

btn_documents.addEventListener('click', function ()
{
    activateTab(tab_social_network);
});

tab_social_network.addEventListener('click', function ()
{
    activateTab(tab_social_network);
});

getProfileData();
async function getProfileData ()
{
    const data = await generalFetch("/fetchProfileData");
    console.log(data.document[0].profile_pic);
    console.log("this is edit dob", data.basic_info[0].editDob)

    if (data.document[0].profile_pic != '-' && data.document[0].profile_pic != null)
    {
        document.getElementById('show-img').src = data.document[0].profile_pic
    }
    else
    {
        show_img.src = "../../../assets/user_icon.png";
    }

    document.getElementById('fname').value = data.basic_info[0].fname
    document.getElementById("lname").value = data.basic_info[0].lname;
    document.getElementById('email').value = data.basic_info[0].email;
    document.getElementById(`${data.basic_info[0].gender}`).checked = true;
    document.getElementById('dob').value = data.basic_info[0].editDob;
    document.getElementById('marital_status').value = data.basic_info[0].marital_status;
    if (data.basic_info[0].bio)
    {

        document.getElementById('bio').value = data.basic_info[0].bio
    } else
    {
        document.getElementById('bio').value = "";
    }



    document.getElementById("phone").value = data.contact_info[0].phone;
    document.getElementById("Emergency_phone").value = data.contact_info[0].emergency_phone;
    if (data.contact_info[0].emergency_contact_person)
    {
        document.getElementById("emergency_contact_person").value = data.contact_info[0].emergency_contact_person;
    } else
    {
        document.getElementById("emergency_contact_person").value = "";
    }
    document.getElementById("cur-addr").value = data.contact_info[0].address;
    if (data.contact_info[0].permanent_address)
    {
        document.getElementById("perm-addr").value = data.contact_info[0].permanent_address;
    } else
    {
        document.getElementById("perm-addr").value = "";
    }


    document.getElementById("driving_license_number").value = data.document[0].driving_license_number;
    document.getElementById("pan_number").value = data.document[0].pan_number;
    document.getElementById("aadhar_number").value = data.document[0].aadhar_number;
    document.getElementById("voterid_number").value = data.document[0].voterid_number;


    const btn_remove_driving_license = document.querySelector('.btn-remove-driving-license');
    const btn_remove_pan = document.querySelector('.btn-remove-pan');
    const btn_remove_aadhar = document.querySelector('.btn-remove-aadhar');
    const btn_remove_voter_id = document.querySelector('.btn-remove-voter-id');
    const btn_remove_school_lc = document.querySelector('.btn-remove-school-lc');
    const btn_remove_marksheet = document.querySelector('.btn-remove-marksheet');

    btn_remove_driving_license.addEventListener('click', function ()
    {
        removeFile('driving_license_file');
    });

    btn_remove_pan.addEventListener('click', function ()
    {
        removeFile('pan_file');
    });

    btn_remove_aadhar.addEventListener('click', function ()
    {
        removeFile('aadhar_file');
    });

    btn_remove_voter_id.addEventListener('click', function ()
    {
        removeFile('voter_id_file');
    });

    btn_remove_school_lc.addEventListener('click', function ()
    {
        removeFile('school_leaving_file');
    });

    btn_remove_marksheet.addEventListener('click', function ()
    {
        removeFile('marksheet_file');
    });


    if (data.document[0].marksheet_file === "-" || !data.document[0].marksheet_file)
    {
        document.getElementById("marksheet-label").style.display = "block";
        document.getElementById("marksheet_link").style.display = "none";
        btn_remove_marksheet.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("marksheet-label").style.display = "none";
        btn_remove_marksheet.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("marksheet_pdf").addEventListener("click", () =>
        {
            window.open(data.document[0].marksheet_file.substring(6));
            return false;
        })
    }



    if (data.document[0].driving_license_file === "-" || !data.document[0].driving_license_file)
    {
        document.getElementById("dl-label").style.display = "block";
        document.getElementById("dl_link").style.display = "none";
        btn_remove_driving_license.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("dl-label").style.display = "none";
        btn_remove_driving_license.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("dl_pdf").addEventListener("click", () =>
        {
            // window.open(data.document[0].driving_license_file.substring(6));
            window.location.href = data.document[0].driving_license_file

            return false;
        })
    }


    if (data.document[0].pan_file === "-" || !data.document[0].pan_file)
    {
        document.getElementById("pan-label").style.display = "block";
        document.getElementById("pan_link").style.display = "none";
        btn_remove_pan.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("pan-label").style.display = "none";
        btn_remove_pan.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("pan_pdf").addEventListener("click", () =>
        {
            // window.open(data.document[0].pan_file.substring(6));
            window.location.href = data.document[0].pan_file
            return false;
        })
    }

    if (data.document[0].aadhar_file === "-" || !data.document[0].aadhar_file)
    {
        document.getElementById("aadhar-label").style.display = "block";
        document.getElementById("aadhar_link").style.display = "none";
        btn_remove_aadhar.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("aadhar-label").style.display = "none";
        btn_remove_aadhar.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("aadhar_pdf").addEventListener("click", () =>
        {
            // window.open(data.document[0].pan_file.substring(6))
            window.location.href = data.document[0].aadhar_file
            return false;
        })
    }



    if (data.document[0].voter_id_file === "-" || !data.document[0].voter_id_file)
    {
        document.getElementById("voter-label").style.display = "block";
        document.getElementById("voter_link").style.display = "none";
        btn_remove_voter_id.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("voter-label").style.display = "none";
        btn_remove_voter_id.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("voter_pdf").addEventListener("click", () =>
        {
            // window.open(data.document[0].voter_id_file.substring(6));
            window.location.href = data.document[0].voter_id_file

            return false;
        })
    }

    if (data.document[0].school_leaving_file === "-" || !data.document[0].school_leaving_file)
    {
        document.getElementById("leaving-label").style.display = "block";
        document.getElementById("leaving_link").style.display = "none";
        btn_remove_school_lc.style.display = "none";
        // document.getElementById("marksheet").value = "";
    } else
    {
        document.getElementById("leaving-label").style.display = "none";
        btn_remove_school_lc.style.display = "block";
        // document.getElementById("marksheet").value = data.document[0].marksheet_file;
        document.getElementById("leaving_pdf").addEventListener("click", () =>
        {
            // window.open(data.document[0].school_leaving_file.substring(6));
            window.location.href = data.document[0].school_leaving_file

            return false;
        })
    }
    // console.log(data.social_network[0].facebook_username);

    document.getElementById("slack_username").value = data.social_network[0].slack_username;
    document.getElementById("facebook_username").value = data.social_network[0].facebook_username;
    document.getElementById("twitter_username").value = data.social_network[0].twitter_username;
    document.getElementById("linkedin_username").value = data.social_network[0].linkedin_username;
}

async function removeFile (doc_name)
{
    // let result = 
    // if (await is_confirm("Are You Sure You want to delete this?")) {

    const result = await getData('/removeFile', {
        doc_name
    });
    await getProfileData();

    // } else {
    //      await getProfileData();

    // }
    // await getProfileData();

}

let dl = document.getElementById("dl");
dl.addEventListener("change", () =>
{
    const file = dl.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("dl-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("dl-label").style.color = "var(--green)"
    };
});

let pan = document.getElementById("pan");
pan.addEventListener("change", () =>
{
    const file = pan.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("pan-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("pan-label").style.color = "var(--green)"
    };
});


let addhar = document.getElementById("aadhar");
addhar.addEventListener("change", () =>
{
    const file = addhar.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("aadhar-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("aadhar-label").style.color = "var(--green)"
    };
});


let voterid = document.getElementById("voterid");
voterid.addEventListener("change", () =>
{
    const file = voterid.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("voter-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("voter-label").style.color = "var(--green)"
    };
});


let leaving = document.getElementById("leaving");
leaving.addEventListener("change", () =>
{
    const file = leaving.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("leaving-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("leaving-label").style.color = "var(--green)"
    };
});


let marksheet = document.getElementById("marksheet");
marksheet.addEventListener("change", () =>
{
    const file = marksheet.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = function (e)
    {
        document.getElementById("marksheet-label").innerHTML = `<i class="fa-solid fa-paperclip"></i> &nbsp;&nbsp;&nbsp;${file.name} uploaded`;
        document.getElementById("marksheet-label").style.color = "var(--green)"
    };
});

document.getElementById("submit").addEventListener("click", async (e) =>
{
    e.preventDefault();
    let formdata = new FormData(document.getElementById("edit-profile"));
    console.log(formdata);

    document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
    {
        elem.style.filter = 'blur(3px)';
        elem.style.pointerEvents = 'none';
        elem.style.userSelect = 'none';
    });
    loader();
    setTimeout(async () =>
    {
        let result = await generalFetchPost("/edit-profile", formdata)

        console.log(result);

        if (result.statusCode == 500)
        {
            showMsg("", result.message)
        } else
        {
            // document.getElementById("loader").style.display = "none";
            console.log("herjhlfsh dk tfyasxedf");

            showMsg("", "Updated Profile");
            setTimeout(() =>
            {
                location.href = "/emp/profile"
            }, 1000)
            document.querySelectorAll('body > *:not(.wrapper)').forEach(elem =>
            {
                elem.style.filter = 'blur(0)';
                elem.style.pointerEvents = 'initial';
                elem.style.userSelect = 'initial';
            });

        }
    }, 5000);



});


const btn_go_back = document.querySelector('.btn-go-back');
btn_go_back.addEventListener('click', function ()
{
    // div_view_all_holidays.style.display = 'none';
    // dashboard_more_1.style.display = 'flex';

    location.href = "/emp/profile"
});