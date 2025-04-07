// import { v2 as cloudinary } from 'cloudinary';
const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv').config();

const cloudinaryConnect = ()=>{
    try {
        cloudinary.config({ 
            // cloud_name: 'djbjxnfat', 
            // api_key: '112293675752216', 
            // api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE'
            // Click 'View API Keys' above to copy your API secret
             
             
             
            cloud_name: process.env.CLOUDINARY_NAME , 
            api_key: process.env.CLOUDINARY_KEY, 
            api_secret: process.env.CLOUDINARY_secret

        }); 
        console.log("connected"); 
    } catch (error) {
        console.log(error);
    }
}

let img = `/home/parmita/Development/hrms-project/public/assets/pexels-bess-hamiti-83687-36487.jpg`
let img2 = `/home/parmita/Development/hrms-project/public/assets/logo.jpeg`
async function cloud(img){
    try {
        
        console.log("entered coud");
        const result = await cloudinary.uploader.upload(img)
        return result;
    } catch (error) {
        console.log(error);
    }
}


 
async function done(){
    let res = await cloud(`/home/parmita/Development/hrms-project/public/assets/logo.jpeg`);
    console.log(res);

}
// done()

module.exports ={cloud,cloudinaryConnect}



// Configuration
//  cloudinary.config({ 
//     cloud_name: 'djbjxnfat', 
//     api_key: '112293675752216', 
//     api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE' // Click 'View API Keys' above to copy your API secret
// });
// variable =`CLOUDINARY_URL=cloudinary://112293675752216:NsDRae2XDINlkRXdBvXIPHkuEcE@djbjxnfat`