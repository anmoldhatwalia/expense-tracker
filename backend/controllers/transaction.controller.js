const Transaction = require('../models/transaction.model');

//create__
exports.createTransaction= async (req,res)=>{
    try{
        const data=await Transaction.create({
            ...req.body,
            userId:req.userId
        });
        res.json(data);

    }
    catch(err){
        res.status(500).json(err);
    }
};

//get all__
exports.getTransaction = async (req,res)=>{
    try{
        const data = await Transaction.find({userId:req.userId})
        res.json(data);
    }
    catch(err){
        res.status(500).json(err);
    }
}
//delete__
exports.deleteTransaction = async (req,res)=>{
    try{
        await Transaction.findByIdAndDelete(req.params.id);
        res.json({msg:"Deleted"});
    }
    catch(err){
        res.status(500).json(err);
    }
};