const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const express = require("express");
const mongoose = require("mongoose");
const registrationController = require("./controller/registrationController");
const allUserController = require("./controller/allUserController");
const userDelateController = require("./controller/userDelateController");
const updateController = require("./controller/updateController");
const app = express();

// middleware 
app.use(express.json());

// bd connection
mongoose
  .connect(
    "mongodb+srv://nextuser:aFBeLTm2DAQacoL8@cluster0.xeyfzz5.mongodb.net/mydatabase?appName=Cluster0",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });

// routes
app.post("/registration", registrationController);
app.get('/allusers', allUserController);
app.delete('/delateuser/:id', userDelateController)
app.post('/updateuser/:id', updateController)

// server setup
app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
