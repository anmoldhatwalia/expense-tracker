const User = require('../models/user.model');
const bcrypt= require('bcrypt')
const jwt = require('jsonwebtoken');

//register__
exports.register = async (req,res)=>{
    try{
        const {name,email,password} = req.body;
        const exist = await User.findOne({email});

        if(exist){
            res.status(400).json({msg:"user is already exist"})
        }
        const hashed = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password:hashed
        })
        res.json(user)
    }

    catch(err){
        res.status(500).json(err)
        
    }
} ;

//login__
exports.login = async (req,res)=>{
    try{
        const { email , password}=req.body;
        const user = await User.findOne({email});

        if(!user){
            res.status(400).json({msg:"user is not found"});
        }
        const match =await bcrypt.compare(password,user.password);
        if(!match){
            res.status(400).json({msg:"wrong password"})
        }
        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        );
        res.json({token});

    }

    catch(err){
        res.status(500).json(err);
    }
};
