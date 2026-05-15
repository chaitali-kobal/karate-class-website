const db = require("../db");

// Register new student (from Register.tsx form)
exports.register = (req, res) => {
  const { firstName, lastName, dob, gender, email, phone, address, city, state, pincode, password } = req.body;

  // Check if email already exists
  db.query("SELECT * FROM students WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) return res.status(400).json({ error: "Email already registered" });

    const sql = `INSERT INTO students (first_name,last_name,dob,gender,email,phone,address,city,state,pincode,password) VALUES (?,?,?,?,?,?,?,?,?,?,?)`;
    db.query(sql, [firstName, lastName, dob, gender, email, phone, address, city, state, pincode, password], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Registration Successful", id: result.insertId });
    });
  });
};

// Login
exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM students WHERE email = ? AND password = ?", [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(401).json({ error: "Invalid email or password" });
    const user = results[0];
    res.json({ message: "Login successful", id: user.id, name: user.first_name, email: user.email, role: "student" });
  });
};

// Get all students (for Admin dashboard)
exports.getAllUsers = (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Get single student by ID (for Portal)
exports.getUserById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM students WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Student not found" });
    res.json(results[0]);
  });
};

// Add student from Admin panel (only existing columns)
exports.addStudent = (req, res) => {
  const { firstName, lastName, dob, gender, email, phone, address, city, state, pincode, password } = req.body;

  db.query("SELECT * FROM students WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) return res.status(400).json({ error: "Email already registered" });

    const sql = `INSERT INTO students (first_name,last_name,dob,gender,email,phone,address,city,state,pincode,password) VALUES (?,?,?,?,?,?,?,?,?,?,?)`;
    db.query(sql, [firstName, lastName, dob, gender, email, phone, address, city, state, pincode, password], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Student added successfully", id: result.insertId });
    });
  });
};

// Update student (only existing columns)
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, dob, gender, email, phone, address, city, state, pincode } = req.body;
  const sql = `UPDATE students SET first_name=?,last_name=?,dob=?,gender=?,email=?,phone=?,address=?,city=?,state=?,pincode=? WHERE id=?`;
  db.query(sql, [firstName, lastName, dob, gender, email, phone, address, city, state, pincode, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Student updated successfully" });
  });
};

// Delete student
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Student deleted successfully" });
  });
};

// Fees - not supported without fee columns
exports.updateFees = (req, res) => {
  res.status(400).json({ error: "Fee columns not available in current table structure" });
};