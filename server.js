const express = require("express");
const app = express();
require("dotenv").config();
const DBConnect = require('./src/config/db')
app.use(express.json());

const empRoutes=require("./src/views/empRoutes");

const port=process.env.PORT;
DBConnect();
app.use("/user",empRoutes);
app.listen(port, () => {
  console.log("Server is running in ", port);
});
