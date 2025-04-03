const multer=require("multer");
const path=require("path")

const upload = multer({ dest: './public/photo' })

const multerStorageForCv=multer.diskStorage({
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

const uploadCv=multer({
  storage:multerStorageForCv
})



const multerStorageForExpense=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,"./public/expense")
  },
  filename:(req,file,cb)=>{
    // console.log(req);
    // console.log(req.cookies);
    // let id=req.cookies.user_id
    console.log("This is my File; ",file);
    console.log("this is file type",file.mimetype);
    let fileType=file.mimetype.split("/")[1];
    console.log("file type:",fileType);
    
    if(fileType=="pdf"){
      const fileName=`${req.cookies.user_id}_${Date.now()}${path.extname(file.originalname)}`;
      console.log(fileName);
      cb(null,fileName)
    }else{
      cb(new Error("Please upload pdf file"))
    }

  }
})

const uploadExpense=multer({
  storage:multerStorageForExpense
})

module.exports={upload,uploadCv,uploadExpense};
                      