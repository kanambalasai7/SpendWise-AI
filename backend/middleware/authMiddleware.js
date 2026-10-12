const jwt=require("jsonwebtoken");

function authMiddleware(req,res,next){

console.log("AUTH MIDDLEWARE CALLED");

const authHeader=req.headers.authorization;

console.log("HEADER:",authHeader);

if(!authHeader||!authHeader.startsWith("Bearer ")){

return res.status(401).json({
message:"Access Denied",
});

}

const token=authHeader.split(" ")[1];

console.log("TOKEN:",token);

try{

const decoded=jwt.verify(token,process.env.JWT_SECRET);

console.log("DECODED:",decoded);

req.user=decoded;

next();

}catch(error){

console.log("JWT ERROR:",error);

return res.status(401).json({
message:"Invalid Token",
});

}

}

module.exports=authMiddleware;