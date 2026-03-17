const emp = require("../models/empModel");

//Create user
const createemp = async (req, res) => {
  try {
    // const employee = new emp(req.body);
    // await employee.save();
    // res.status(201).json(employee);
    const {name,age,email}=req.body;
    const employee=await emp.create({
      name,
      email,age
    });
    res.status(200).send(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//getuser
const getemp = async (req, res) => {
  try {
    const employees = await emp.find();
    // const employees = await emp.findOne();
//     const employees=await emp.aggregate([
//   {
//     $match:
//       {
//         age: {
//           $gte: 20
//         }
//       }
//   }
// ])
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json(error);
  }
};

//getuserbyid
const getempbyid = async (req, res) => {
  try {
    const employee = await emp.findById(req.params.id);
    if (!employee) {
      return res.status(400).json({ message: "Empl not found" });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json(error);
  }
};
//update user
const updateuser=async(req,res)=>{
    try{
        // const employeeup=await emp.findByIdAndUpdate(
        //     req.params.id,
        //     req.body
        // );
        
       // res.json(employeeup)
       const  employee=await emp.findById(req.params.id);
        if(!employee){
          res.status(400);
          throw new Error("Employee not found")
        }
        const updateemp=await emp.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(200).send(updateemp)
       
    }catch(error){
        res.status(500).json(error);
    }
}
//delete user
const deleteuser=async(req,res)=>{
    try{
       const  employee=await emp.findById(req.params.id);
        if(!employee){
          res.status(400);
          throw new Error("Employee not found")
        }
      //  const emplyeedel= await emp.findByIdAndDelete(req.params.id);
      const emplyeedel=await emp.deleteOne({_id:req.params.id});
        res.status(200).send({id:req.params.id});
    }
    catch(error){
        res.status(500).json(error);
    }
}
module.exports = { createemp, getemp,getempbyid,updateuser,deleteuser };
