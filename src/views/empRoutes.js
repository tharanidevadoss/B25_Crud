const express=require('express');
const router=express.Router();

const {createemp,getemp,getempbyid,updateuser,deleteuser}=require('../controllers/empController')
const {userValidation}=require('../validations/userValidation')

router.post("/save",userValidation,createemp);
router.get("/getdata",getemp);
router.get("/getdatabyid/:id",getempbyid)
router.put("/update/:id",updateuser);
router.delete("/delete/:id",deleteuser)

module.exports=router;