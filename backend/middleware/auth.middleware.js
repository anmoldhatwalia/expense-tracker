const jwt = require('jsonwebtoken');

module.exports = (req,res,next)=>{

    const token = req.headers.authorization;
    
    if(!token){
        res.status(401).json({msg:'No Token Provided'});
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.userId=decoded.userId;
        next();
    }
    catch(err){
        res.status(401).json({msg:'invalid Token'})
    }

};