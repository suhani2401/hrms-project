
const multer = require('multer');
const path = require('path');
const db = require('./db');
let employee_id;
async function fetchEmployeeID (){
  
  const [result]=await db.query(`SELECT emp_id FROM employee_bd where user_id=1`)
  employee_id=result;
}
fetchEmployeeID();
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/uploads');
    },
    filename: (req, file, cb) => {
        cb(null, employee_id + path.extname(file.originalname)); 
    }
});


const upload = multer({ storage: storage });

module.exports = upload;