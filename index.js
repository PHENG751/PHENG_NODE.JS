const express = require('express');
const app = express();
const port = 3000;
const liststudents = require('./MODEL/studentModule');

app.use(express.json());

const studentRoute = require("./ROUTER/studentRoute");
app.use("/student", studentRoute);

// 1.Using Status 200 --> get() student success
app.get("/students", (req, res) => {
    res.status(200).json({
        status: 200,
        message: "Get all students successfully",
        data: liststudents
    });
});

//ACCESS ROOT PROJECT
app.get("/", (req, res) => {
  res.send("Welcome to the Node.js server!");
});

//Start up Node.js
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//  Server Startup Node.js
module.exports = app;

