const Transaction = require('../models/transaction.model');
const mongoose = require('mongoose');

//monthly__
exports.getMonthly = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.userId);
        const data = await Transaction.aggregate([
            { $match: { userId: userId } },
            {
                $group: {
                    _id: { $month: "$date" },
                    total: { $sum: "$amount" }
                }
            }
        ]);
        
        res.json(data);
        
    }
    
    catch (err) {
        res.status(500).json(err);
    }
};

//category
exports.getCategory = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.userId);
        const data = await Transaction.aggregate([
            { $match: { userId: userId, type: "expense" } },
            {
                $group:{
                    _id:"$category",
                    total:{$sum :"$amount"}
                }
            }
        ]);
        res.json(data);
    }

    catch (err) {
        res.status(500).json(err);
    }
}