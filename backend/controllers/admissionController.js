const db = require("../db");

exports.applyAdmission = (req, res) => {

  const {
    firstName,
    lastName,
    dob,
    gender,
    email,
    phone,
    address,
    city,
    state,
    pincode,
    password
  } = req.body;

  // Check if email already exists
  const checkEmail = "SELECT * FROM students WHERE email = ?";

  db.query(checkEmail, [email], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json("Database error");
    }

    if (result.length > 0) {
      return res.json("Email already registered");
    }

    const sql = `
INSERT INTO students
(first_name,last_name,dob,gender,email,phone,address,city,state,pincode,password)
VALUES (?,?,?,?,?,?,?,?,?,?,?)
`;

    db.query(
      sql,
      [
        firstName,
        lastName,
        dob,
        gender,
        email,
        phone,
        address,
        city,
        state,
        pincode,
        password
      ],
      (err, result) => {

        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        res.json({
          message: "Student Registered Successfully"
        });

      }
    );

  });

};