

// exports.generalResponse = (data,message,code) => {
//     return {
//         data : data,
//         message : message,
//         success : "success"
//     }
// }
exports.sendResponse = (res, statusCode, message, data = null) => {
    return res.status(statusCode).json({
      message: message,
      data: data,
    });
  };
  
