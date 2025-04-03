// import { v2 as cloudinary } from 'cloudinary';
const cloudinary = require('cloudinary').v2;


let img = `https://www.google.com/url?sa=i&url=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fimage&psig=AOvVaw2j7c4O9vfPeMiHVHbgqAH2&ust=1743750905018000&source=images&cd=vfe&opi=89978449&ved=2ahUKEwjhsLe7qLuMAxV0RmwGHaH9KkAQjRx6BAgAEBk`

async function cloud(){
    const result = await cloudinary.uploader.upload(img)
    console.log("entered coud");
}
 // Configuration
 cloudinary.config({ 
    cloud_name: 'djbjxnfat', 
    api_key: '112293675752216', 
    api_secret: 'NsDRae2XDINlkRXdBvXIPHkuEcE' // Click 'View API Keys' above to copy your API secret
});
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