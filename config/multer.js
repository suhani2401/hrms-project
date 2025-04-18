const multer=require("multer");
const path=require("path")

const upload = multer({ dest: './public/photo' })

const storage = multer.memoryStorage();

const uploadnew = multer({ storage: storage, });


const multerStorageForCv=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,"./public/cvFile")
  },
  filename:(req,file,cb)=>{
    // console.log(req);
    if(!file){
      cb(new Error("Please upload CV file"))
    }else{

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


// for storing the documents

const Docsstorage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log("inside multer");
    console.log(file);
    if (file.fieldname === "profile_pic") {
      if (file.mimetype === "image/jpeg") {
        cb(null, "./public/uploads");
      } else {
        cb(new Error("Only JPEG and JPG file is allowed in profile pic!"), false);
      }
    } else {
      if (file.mimetype === "application/pdf") {
        cb(null, "./public/uploads");
      } else {
        cb(new Error("Only PDF files are allowed!"), false);
        
      }
    }
  },
  filename: (req, file, cb) => {
    // console.log(file,"filename");
    // console.log(path.extname("hello"));
    // console.log(file.mimetype);
    // console.log(file.mimetype === "application/pdf");
    // console.log(Date.now());
    // console.log(new Date());
    cb(
      null,
      `user${req.cookies.user_id}_${file.fieldname}_${new Date()}${path.extname(
        file.originalname
      )}`
    );
  },
});

const uploadDocs = multer({
  storage: Docsstorage,
  limits: { fileSize: 5 * 1024 * 1024 },
});


const multerStorageForHolidays = multer.diskStorage({
    destination: (req, imageFile, cb) => {


      cb(null, "./public/uploads/holiday_image");
    },
    filename: (req, imageFile, cb) => {
      cb(null, imageFile.fieldname + Date.now() + "-" + imageFile.originalname);
    },
  });

  const uploadHoliday = multer({
    storage: multerStorageForHolidays,
    fileFilter(req, file, cb) {
      if (!file.originalname.match(/.(png|jpg|jpeg)$/)) {
        return cb(new Error("Please upload a Image"));
      }
      cb(undefined, true);
    },
  });



module.exports={upload,uploadCv,uploadExpense,uploadDocs,uploadHoliday,uploadnew};
                      