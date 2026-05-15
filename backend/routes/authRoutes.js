const express = require("express");
const router = express.Router();
const { register, login, getAllUsers, getUserById, addStudent, updateUser, deleteUser, updateFees } = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.post("/users", addStudent);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/fees", updateFees);

module.exports = router;
