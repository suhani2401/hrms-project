const multer=require("multer");
const path=require("path")

// const upload = multer({ dest: './public/photo' })

const multerStorage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,"./public/cvFile")
  },
  filename:(req,file,cb)=>{
    // console.log(req);
    console.log("This is my File; ",file);
    console.log("this is file type",file.mimetype);
    let fileType=file.mimetype.split("/")[1];
    console.log("file type:",fileType);
    
    if(fileType=="pdf"){
      const fileName=`${req.body.fname}${Date.now()}${path.extname(file.originalname)}`;
      console.log(fileName);
      cb(null,fileName)
    }else{
      cb(new Error("Please upload pdf file"))
    }

  }
})

const upload=multer({
  storage:multerStorage
})


module.exports=upload;
 