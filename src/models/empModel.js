const mongoose = require("mongoose");

const empschema = new mongoose.Schema({
  name: {
    type: String,
    reuired: [true, "Name is Required"],
    minlength: 5,
  },
  email:{
    type:String,
    required:[true,"Email is mandatory"],
    unique:true,
    match:[/^\S+@\S+\.\S+$/,"Enter valid email"]
  },
  age:{
    type:Number,
    min:18,
    max:60
  }
});
module.exports=mongoose.model("Employee",empschema)
