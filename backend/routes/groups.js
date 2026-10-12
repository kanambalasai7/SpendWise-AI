const express=require("express");

const router=express.Router();

const authMiddleware=require("../middleware/authMiddleware");

const{

getGroups,

createGroup,

deleteGroup,

addMember,

deleteMember,

addGroupExpense,

deleteGroupExpense,

}=require("../controllers/groupsController");

router.use(authMiddleware);

router.get("/",getGroups);

router.post("/",createGroup);

router.delete("/:id",deleteGroup);

router.post("/:id/member",addMember);

router.delete("/:id/member/:memberName",deleteMember);

router.post("/:id/expense",addGroupExpense);

router.delete("/:id/expense/:expenseIndex",deleteGroupExpense);

module.exports=router;