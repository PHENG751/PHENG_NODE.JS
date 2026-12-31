const express = require("express");
const router = express.Router();

const { getaAllStudent, createStudent ,getStudentByID} = require("../CONTROLLER/studentController");

// 1.Using method get + Status (200)
router.get("/", getaAllStudent);

// 2.Using method post + Status (201)
router.post("/", createStudent);

// 3.Using method get + Status (200,400,404) => getStudentByID
router.get("/:id", getStudentByID);


module.exports = router