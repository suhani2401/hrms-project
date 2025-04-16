exports.sendResponse = (res, statusCode, message,data = null) => {
    return res.status(statusCode).json({
      statusCode:statusCode,
      message: message,
      data: data,
    });
  };