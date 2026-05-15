const express = require("express");
const router = express.Router();
const admissionController = require("../controllers/admissionController");

router.post("/apply", admissionController.applyAdmission);

module.exports = router;