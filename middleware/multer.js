const express = require('express');
const multer = require('multer');
const { sendResponse } = require('../helper/sendResponse');


const app = express();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads/")
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname.replace(/\s/g, ""));
    },
})



const memstorage = multer.memoryStorage();

// const upload = multer({ storage: memstorage });

const newMulter = (req,res)=>{
    const uploadFile = multer({
        storage: memstorage,
        fileFilter: async function (req, file, cb) {
            // console.log(file);
            // console.log("file",file);
            if (file.mimetype != 'image/jpeg' && file.mimetype != 'image/png' && file.mimetype != 'image/jpg' && file.mimetype != 'image/gif' ) {
                req.fileValidationError = "Not allowed file";
                return cb(null, false, req.fileValidationError);
            }
            cb(null, true)
        }
    })
    
}

const uploadResume = (req, res, next) => {
    const uploader = uploadFile.single('resume-file')
    uploader(req, res, (err) => {
        if (err) {
            // sendResponse({ sucess: false }, "not uploaded", 400);
        }
        next();
    })
}

const uploadNothing = (req, res, next) => {
    const uploader = uploadFile.none()
    uploader(req, res, (err) => {
        if (err) {
            // sendResponse({ sucess: false }, "not uploaded", 400);
        }
        next();
    })
}











module.exports = { uploadResume, uploadNothing,newMulter };