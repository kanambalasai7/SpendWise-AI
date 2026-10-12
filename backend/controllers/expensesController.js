const Expense=require("../models/Expense");

// GET ALL EXPENSES

const getExpenses=async(req,res)=>{
try{

const expenses=await Expense.find({
user:req.user.id,
}).sort({
date:-1,
});

res.json(expenses);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// CREATE EXPENSE

const createExpense=async(req,res)=>{
try{

const expense=await Expense.create({

title:req.body.title,

amount:req.body.amount,

category:req.body.category,

date:req.body.date||Date.now(),

user:req.user.id,

});

res.status(201).json(expense);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// UPDATE EXPENSE

const updateExpense=async(req,res)=>{
try{

const expense=await Expense.findOneAndUpdate(

{
_id:req.params.id,
user:req.user.id,
},

{

title:req.body.title,

amount:req.body.amount,

category:req.body.category,

date:req.body.date,

},

{

new:true,

}

);

if(!expense){

return res.status(404).json({
message:"Expense Not Found",
});

}

res.json(expense);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// DELETE EXPENSE

const deleteExpense=async(req,res)=>{
try{

const expense=await Expense.findOneAndDelete({

_id:req.params.id,

user:req.user.id,

});

if(!expense){

return res.status(404).json({
message:"Expense Not Found",
});

}

res.json({
message:"Expense Deleted Successfully",
});

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

module.exports={

getExpenses,

createExpense,

updateExpense,

deleteExpense,

};