const streamifier = require("streamifier");
const { sendResponse } = require("../helper/sendResponse");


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
            api_secret: process.env.CLOUDINARY_SECRET

        }); 
        console.log("connected to cloudinary"); 
    } catch (error) {
        console.log(error);
    }
}
// const CloudinaryUploadmultiplefile = (req,res) => {
  // return new Promise((resolve, reject) => {
    
  // })

// }
const CloudinaryUpload = (buffer) => {
  return new Promise((resolve, reject) => {
    let stream = cloudinary.uploader.upload_stream((error, result) => {
      if (result) {
        resolve(result);
      } else {
        reject(error);
      }
    });
    streamifier.createReadStream(buffer).pipe(stream);
  });
};


 




const handleDriverDocumentCloudinary = async (req, res, next) => {
  console.log("klkl");
console.log(req.files);
const files = [
  req?.files?.profile_pic !== undefined &&
  req?.files?.profile_pic[0],
  req?.files?.driving_license_file !== undefined &&
    req?.files?.driving_license_file[0],
  req?.files?.pan_file !== undefined && req?.files?.pan_file[0],
  req?.files?.aadhar_file !== undefined && req?.files?.aadhar_file[0],
  req?.files?.voter_id_file !== undefined && req?.files?.voter_id_file[0],
  req?.files?.school_leaving_file !== undefined &&
    req?.files?.school_leaving_file[0],
  req?.files?.marksheet_file !== undefined && req?.files?.marksheet_file[0],
];

  // console.log(req.files);
  // if (!req?.file) {
    console.log(files)
    
    let count=0
    files.forEach(async(file)=>{
      console.log(count);
      
      if(file){
        console.log('b inc',file);
        
        try {
          const result = await CloudinaryUpload(file.buffer);
          console.log(result);
          file.cloudinary = result;
          
          console.log('a inc',count);
          
          if(count === 6){
            console.log('next from clo');
            req.files=files
            
            next();

          }
          count++;

          
          
        } catch (error) {
          console.log(error);
          sendResponse(res, 500, "Error uploading document");
        }
      }else{
        if(count === 6){
          console.log('next from clo');
          req.files=files

          next();
        }
        count++

      }
    
    })
    
 
};








 const DocumentCloudinary = async (req, res, next) => {
  console.log("new cloudinary");

  console.log(req.files);
  if (!req.file) {
    let count=0
    req.files.forEach(async(file)=>{
      try {
        const result = await CloudinaryUpload(file.buffer);
        console.log(result);
        file.url = result.url;
        if(count === 2){
          next();
        }
        count++;
        
        
      } catch (error) {
        console.log(error);
        errorResponse(res, 500, "Error uploading document");
      }
    })
    
  } else {
    try {
      const result = await CloudinaryUpload(req.file.buffer);
      console.log(result);
      req.file = result;
      next();
    } catch (error) {
      console.log(error);
      errorResponse(res, 500, "Error uploading document");
    }
  }
};



module.exports ={handleDriverDocumentCloudinary,cloudinaryConnect,DocumentCloudinary}