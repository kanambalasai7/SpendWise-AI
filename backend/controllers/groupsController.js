const Group=require("../models/Group");

// GET GROUPS

const getGroups=async(req,res)=>{
try{

const groups=await Group.find({
user:req.user.id,
});

res.json(groups);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// CREATE GROUP

const createGroup=async(req,res)=>{
try{

const group=await Group.create({

name:req.body.name,

user:req.user.id,

members:[],

expenses:[],

});

res.status(201).json(group);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// DELETE GROUP

const deleteGroup=async(req,res)=>{
try{

const group=await Group.findOneAndDelete({

_id:req.params.id,

user:req.user.id,

});

if(!group){

return res.status(404).json({
message:"Group Not Found",
});

}

res.json({
message:"Group Deleted",
});

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// ADD MEMBER

const addMember=async(req,res)=>{
try{

const group=await Group.findOne({

_id:req.params.id,

user:req.user.id,

});

if(!group){

return res.status(404).json({
message:"Group Not Found",
});

}

group.members.push(req.body.member);

await group.save();

res.json(group);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// DELETE MEMBER

const deleteMember=async(req,res)=>{
try{

const group=await Group.findOne({

_id:req.params.id,

user:req.user.id,

});

if(!group){

return res.status(404).json({
message:"Group Not Found",
});

}

group.members=group.members.filter(
member=>member!==req.params.memberName
);

await group.save();

res.json(group);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// ADD GROUP EXPENSE

const addGroupExpense=async(req,res)=>{
try{

const group=await Group.findOne({

_id:req.params.id,

user:req.user.id,

});

if(!group){

return res.status(404).json({
message:"Group Not Found",
});

}

group.expenses.push(req.body);

await group.save();

res.json(group);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

// DELETE GROUP EXPENSE

const deleteGroupExpense=async(req,res)=>{
try{

const group=await Group.findOne({

_id:req.params.id,

user:req.user.id,

});

if(!group){

return res.status(404).json({
message:"Group Not Found",
});

}

group.expenses.splice(req.params.expenseIndex,1);

await group.save();

res.json(group);

}catch(error){

res.status(500).json({
message:error.message,
});

}
};

module.exports={

getGroups,

createGroup,

deleteGroup,

addMember,

deleteMember,

addGroupExpense,

deleteGroupExpense,

};