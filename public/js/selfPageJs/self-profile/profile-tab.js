const basic_info = document.querySelector('.basic-info');
const company_relations = document.querySelector('.company-relations');
const contact_info = document.querySelector('.contact-info');
const documents = document.querySelector('.documents');
const social_network = document.querySelector('.social-network');

const tab_basic_info =  document.getElementById('tab-basic-info');
const tab_company_relations =  document.getElementById('tab-company-relations');
const tab_contact_info =  document.getElementById('tab-contact-info');
const tab_documents =  document.getElementById('tab-documents');
const tab_social_network =  document.getElementById('tab-social-network');

activateTab(tab_basic_info);

function activateTab(tab){
    if(tab == tab_basic_info){
        basic_info.style.display = 'flex';
        company_relations.style.display = 'none';
        contact_info.style.display = 'none';
        documents.style.display = 'none';
        social_network.style.display = 'none';

        tab_basic_info.classList.add('active');
        tab_company_relations.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');

        document.querySelector('.span-edit-profile').addEventListener('click', function(){
            window.location.href = './edit-profile';
        });
    }
    else if(tab == tab_company_relations){
        company_relations.style.display = 'flex';
        contact_info.style.display = 'none';
        documents.style.display = 'none';
        basic_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_company_relations.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if(tab == tab_contact_info){
        contact_info.style.display = 'flex';
        company_relations.style.display = 'none';
        documents.style.display = 'none';
        basic_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_contact_info.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_documents.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else if(tab == tab_documents){
        documents.style.display = 'flex';
        company_relations.style.display = 'none';
        basic_info.style.display = 'none';
        contact_info.style.display = 'none';
        social_network.style.display = 'none';

        tab_documents.classList.add ('active');
        tab_contact_info.classList.remove('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_social_network.classList.remove('active');
    }
    else{
        social_network.style.display = 'flex';
        company_relations.style.display = 'none';
        contact_info.style.display = 'none';
        basic_info.style.display = 'none';
        documents.style.display = 'none';

        tab_social_network.classList.add('active');
        tab_basic_info.classList.remove('active');
        tab_company_relations.classList.remove('active');
        tab_contact_info.classList.remove('active');
        tab_documents.classList.remove('active');
    }
}

tab_basic_info.addEventListener('click', function(){
    activateTab(tab_basic_info);
});

tab_company_relations.addEventListener('click', function(){
    activateTab(tab_company_relations);
});

tab_contact_info.addEventListener('click', function(){
    activateTab(tab_contact_info);
});

tab_documents.addEventListener('click', function(){
    activateTab(tab_documents);
});

tab_social_network.addEventListener('click', function(){
    activateTab(tab_social_network);
});



document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById("resign").addEventListener("click",()=>{
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "block";
        
    })
    document.getElementById("cancel").addEventListener("click",()=>{
        document.getElementById("user-profile").classList.toggle("blured");
        document.getElementById("resignation-form").style.display = "none";
        
    })
})