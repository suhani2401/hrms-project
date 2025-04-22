
const jwt=require('jsonwebtoken')

async function managerMiddleware(req,res,next) {
    //console.log("inside the managerMiddleware: ");
    // console.log(req.role);

    let decode=jwt.verify(req.cookies.token,process.env.SECRET_KEY);
    //console.log("token is :",decode);
    if(decode.role=="Hr"){
        next()
    }else{
        console.log("Access denied...");
        res.redirect("/emp/dashboard")
    }
    
}

module.exports = managerMiddleware;