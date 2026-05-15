const express = require("express");
const router = express.Router();
const {
  getProfile, getAllProfiles, createProfile,
  updateProfile, deleteProfile, updateFees
} = require("../controllers/profileController");

router.get("/", getAllProfiles);
router.get("/:student_id", getProfile);
router.post("/", createProfile);
router.put("/:student_id", updateProfile);
router.delete("/:student_id", deleteProfile);
router.put("/:student_id/fees", updateFees);

module.exports = router;
