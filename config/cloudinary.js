// import { v2 as cloudinary } from 'cloudinary';
const cloudinary = require('cloudinary').v2;

exports.cloudinaryConnect = ()=>{
    try {
        cloudinary.config({ 
            cloud_name: 'djbjxnfat', 
            api_key: '112293675752216', 
            api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE' // Click 'View API Keys' above to copy your API secret
        }); 
        console.log("connected"); 
    } catch (error) {
        console.log(error);
    }
}

let img = `/home/parmita/Development/hrms-project/public/assets/pexels-bess-hamiti-83687-36487.jpg`

async function cloud(){
    try {
        
        const result = await cloudinary.uploader.upload(img)
       const url = await cloudinary.url(img, {width: 100, height: 150, crop: "fill"})
       console.log(url);
        console.log("entered coud");
    } catch (error) {
        console.log(error);
    }
}
 // Configuration
//  cloudinary.config({ 
//     cloud_name: 'djbjxnfat', 
//     api_key: '112293675752216', 
//     api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE' // Click 'View API Keys' above to copy your API secret
// });
// variable =`CLOUDINARY_URL=cloudinary://112293675752216:NsDRae2XDINlkRXdBvXIPHkuEcE@djbjxnfat`

cloud()
// async function cloud() {
//     console.log("cloudinary");
//     // Configuration
//     cloudinary.config({ 
//         cloud_name: 'djbjxnfat', 
//         api_key: '112293675752216', 
//         api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE' // Click 'View API Keys' above to copy your API secret
//     });
    
//     // Upload an image
//      const uploadResult = await cloudinary.uploader
//        .upload(
//            'https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg', {
//                public_id: 'shoes',
//            }
//        )
//        .catch((error) => {
//            console.log(error);
//        });
    
//     console.log(uploadResult);
    
//     // Optimize delivery by resizing and applying auto-format and auto-quality
//     const optimizeUrl = cloudinary.url('shoes', {
//         fetch_format: 'auto',
//         quality: 'auto'
//     });
    
//     console.log(optimizeUrl);
    
//     // Transform the image: auto-crop to square aspect_ratio
//     const autoCropUrl = cloudinary.url('shoes', {
//         crop: 'auto',
//         gravity: 'auto',
//         width: 500,
//         height: 500,
//     });
    
//     console.log(autoCropUrl);    
// }
// cloud();

// Require the cloudinary library
// const cloudinary = require('cloudinary').v2;

// // Return "https" URLs by setting secure: true
// cloudinary.config({
//   secure: true
// });
// // 
// // Log the configuration
// console.log(cloudinary.config());