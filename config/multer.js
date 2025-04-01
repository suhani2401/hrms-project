const multer=require("multer");


const upload = multer({ dest: './public/photo' })


module.exports=upload;
 