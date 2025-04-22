const joi = require("joi");
const { sendResponse } = require("../helper/sendResponse");

const cvSchema = joi.object({
  mimetype: joi
    .string()
    .valid("image/jpeg", "image/png", "image/jpg", "application/pdf")
    .messages({
      "any.only": "File type must be jpeg, png,pdf, or jpg",
    }),
  size: joi
    .number()
    .max(10000 * 1024)
    .messages({
      "number.max": "File size must be less than or equal to 10 mb",
    }),
});

const editProfileValidator = async (req, res, next) => {
    console.log('in edit validator');
    
  let file = req.files;
  // // console.log(file);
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
  // console.log(files);

  //    if(req?.files?.driving_license_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.driving_license_file[0].mimetype,
  //                 size : req?.files?.driving_license_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //           setTimeout(()=>{
  //             next();
  //           },5000);

  //             console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }
  //     if(req?.files?.pan_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.pan_file[0].mimetype,
  //                 size : req?.files?.pan_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //             setTimeout(()=>{
  //                 next();
  //               },5000);
  //             // console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }

  //     if(req?.files?.aadhar_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.aadhar_file[0].mimetype,
  //                 size : req?.files?.aadhar_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //             setTimeout(()=>{
  //                 next();
  //               },5000);
  //             // console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }
  //     if(req?.files?.voter_id_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.voter_id_file[0].mimetype,
  //                 size : req?.files?.voter_id_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //             setTimeout(()=>{
  //                 next();
  //               },5000);

  //             // console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }
  //     if(req?.files?.school_leaving_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.school_leaving_file[0].mimetype,
  //                 size : req?.files?.school_leaving_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //             setTimeout(()=>{
  //                 next();
  //               },5000);

  //             // console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }
  //     if(req?.files?.marksheet_file !== undefined ){
  //         try {
  //             await cvSchema.validateAsync({
  //                 mimetype : req?.files?.marksheet_file[0].mimetype,
  //                 size : req?.files?.marksheet_file[0].size
  //             },{
  //                 abortEarly:false
  //             })

  //             setTimeout(()=>{
  //                 next();
  //               },5000);

  //             // console.log("done");
  //         } catch (error) {
  //             if(error){
  //                     const errors = error.details.map((err)=>err.message);
  //                     console.log(errors,"99i9iiipoi");
  //                     return sendResponse(res,500,"error in edit profile file validation",{
  //                         error: errors
  //                     })

  //                 }
  //         }

  //     }

  // const { file } = req;
  // console.log(req.file);
  // console.log(file);
//   if (req?.files) {

    // const { RC_BOOK, PUC, Insurance } = req.files;
    // console.log("files from middleware");
    // console.log(RC_BOOK[0]);
    // console.log(PUC[0]);
    // console.log(Insurance[0]);
    //   console.log(req?.files);

    //   const files = [
    //     req?.files?.RC_BOOK && req?.files?.RC_BOOK[0],
    //     req?.files?.PUC && req?.files?.PUC[0],
    //     req?.files?.Insurance && req?.files?.Insurance[0],
    //   ];
    console.log(files)
    ;

    
    let count = 0;
    files.forEach(async (file) => {
        console.log('befor inc',count);
        console.log(file);
        
        
      if (file) {
        // console.log('in the if');
        
        
        try {
          const { error } = cvSchema.validate({
            mimetype: file.mimetype,
            size: file.size,
          });
          if (error) {
            console.log('error',error);


            
            return sendResponse(res, 400, error.details[0].message,error);
          }

        //   console.log('inc',count);


          if (count === 6) {
            console.log('next from vali');
            
            next();
          }
          count++
        } catch (error) {
          console.log(error);
          return sendResponse(res, 500, "Error uploading document",error);
        }
      }else{
        console.log(count);
        
        if (count === 6) {
            console.log('next from valiiiiiii');
            
            
            next();
          }
          count++

      }
    });
  }
//    else {
//     const { error } = driverDocumentSchema.validate({
//       file: req?.file,
//       size: req?.file?.size,
//     });

//     if (error) {
//       return errorResponse(res, 400, error.details[0].message);
//     }
//   }

//   next();
// };

const fileValidator = async (req, res, next) => {
  console.log("entered filevalidator");
  let file = req.file;
  // console.log(req.files);
  // console.log(req.file);
  // console.log("This is my File; ",file);
  // console.log("this is file type",file.mimetype);
  // let fileType=file.mimetype.split("/")[1];
  // console.log("file type:",fileType);
    if (!req.file) {

      return sendResponse(res, 500, "Upload Your file", {
        error: "File is required",
      });
    } else {
    try {
      console.log(req.file);
      
      await cvSchema.validateAsync(
        {
          mimetype: file.mimetype,
          size: file.size,
        },
        {
          abortEarly: false,
        }
      );
      //
      next();
      console.log("done");
    } catch (error) {
      if (error) {
        const errors = error.details.map((err) => err.message);
        console.log(errors, "99i9iiipoi");
        return sendResponse(res, 500, "error in cv file validation", {
          error: errors,
        });
      }
    }
  }
};

module.exports = { fileValidator, editProfileValidator };

const cvValidation = (req, res, next) => {
  const data = req.file;
  console.log(data);
  //
};

// export const fileValidationJoi = (req, res, next) => {
//   // const { file } = req;
//   console.log(req.file);
//   // console.log(file);
//   if (req?.files) {
//     // const { RC_BOOK, PUC, Insurance } = req.files;
//     // console.log("files from middleware");
//     // console.log(RC_BOOK[0]);
//     // console.log(PUC[0]);
//     // console.log(Insurance[0]);
//     console.log(req?.files);

//     const files = [req?.files?.RC_BOOK && req?.files?.RC_BOOK[0] , req?.files?.PUC && req?.files?.PUC[0], req?.files?.Insurance && req?.files?.Insurance[0]];
//     let count = 0;
//     files.forEach(async (file) => {
//       try {
//         const { error } = driverDocumentSchema.validate({
//           file: file,
//           size: file.size,
//         });
//         if (error) {
//           return errorResponse(res, 400, error.details[0].message);
//         }
//         count++;
//         if (count === 3) {
//           next();
//         }
//       } catch (error) {
//         console.log(error);
//         return errorResponse(res, 500, "Error uploading document");
//       }
//     });
//   } else {
//     const { error } = driverDocumentSchema.validate({
//       file: req?.file,
//       size: req?.file?.size,
//     });

//     if (error) {
//       return errorResponse(res, 400, error.details[0].message);
//     }
//   }

//   next();
// };
