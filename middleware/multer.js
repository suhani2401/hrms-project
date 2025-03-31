const express = require('express');
const multer = require('multer');
const { generalResponse } = require('../helper/generalResponse');


const app = express();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads/")
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname.replace(/\s/g, ""));
    },
})

const uploadFile = multer({
    storage: storage,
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

const uploadProfile = (req, res, next) => {
    const uploader = uploadFile.single('profilepic')
    uploader(req, res, (err) => {
        if (err) {
            res.json(generalResponse({ sucess: false }, "not uploaded", 400));
        }
        next();
    })
}

const uploadNothing = (req, res, next) => {
    const uploader = uploadFile.none()
    uploader(req, res, (err) => {
        if (err) {
            res.json(generalResponse({ sucess: false }, "not uploaded", 400));
        }
        next();
    })
}




module.exports = { uploadProfile, uploadNothing };