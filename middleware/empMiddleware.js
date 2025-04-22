const jwt = require("jsonwebtoken");
const { sendResponse } = require("../helper/sendResponse");



function empMiddleware(req,res,next){
    // console.log("this is my role: ",req.role);
    // console.log(req.body);
    // console.log("inside the empMiddleware...");

    // console.log(req.cookies);
    let token=req.cookies.token;
// console.log(typeof(token));

if(token){

// console.log("this is my token",req.cookies.token);
let tokenValid=jwt.verify(token,process.env.SECRET_KEY,(error,decoded)=>{
    if(error){
        console.log("Access denied from...");
        res.redirect('/login')
        return sendResponse(res,400,"Access denied")
        
    }else{
        //console.log("token validation from empMiddleware: ",decoded);
        req.user_id=decoded.user_id;
        next()
    }

});

} else{
console.log("Access denied...");
res.redirect('/login')

}
}


module.exports = empMiddleware;