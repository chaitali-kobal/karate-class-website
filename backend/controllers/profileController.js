const db = require("../db");

// Helper to format date to YYYY-MM-DD
const formatDate = (date) => {
  if (!date) return null;
  return new Date(date).toISOString().split('T')[0];
};

// Get profile by student_id
exports.getProfile = (req, res) => {
  const { student_id } = req.params;
  db.query("SELECT * FROM student_profiles WHERE student_id = ?", [student_id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Profile not found" });
    res.json(results[0]);
  });
};

// Get all profiles with student basic info (for Admin)
exports.getAllProfiles = (req, res) => {
  const sql = `
    SELECT sp.*, s.first_name, s.last_name, s.email, s.phone, s.city, s.state
    FROM student_profiles sp
    JOIN students s ON sp.student_id = s.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Create profile (Admin adds a student profile)
exports.createProfile = (req, res) => {
  const {
    student_id, belt_rank, belt_color, course, classes_attended,
    tournament_wins, attendance_rate, hours_trained, katas_learned,
    tournaments, next_belt_test, status, total_fees, fees_paid,
    fees_remaining, last_payment_date
  } = req.body;

  // Check if profile already exists
  db.query("SELECT * FROM student_profiles WHERE student_id = ?", [student_id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) return res.status(400).json({ error: "Profile already exists for this student" });

    const sql = `
      INSERT INTO student_profiles
      (student_id, belt_rank, belt_color, course, classes_attended, tournament_wins,
       attendance_rate, hours_trained, katas_learned, tournaments, next_belt_test,
       status, total_fees, fees_paid, fees_remaining, last_payment_date)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `;
    db.query(sql, [
      student_id, belt_rank || 'White Belt', belt_color || '#D1D5DB',
      course, classes_attended || 0, tournament_wins || 0,
      attendance_rate || 0, hours_trained || 0, katas_learned || 0,
      tournaments || 0, next_belt_test, status || 'Active',
      total_fees || 5000, fees_paid || 0, fees_remaining || 5000,
      last_payment_date
    ], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Profile created successfully", id: result.insertId });
    });
  });
};

// Update profile (Admin edits student profile)
exports.updateProfile = (req, res) => {
  const { student_id } = req.params;
  const {
    belt_rank, belt_color, course, classes_attended, tournament_wins,
    attendance_rate, hours_trained, katas_learned, tournaments,
    next_belt_test, status, total_fees, gpa
  } = req.body;

  const beltColors = {
    'White Belt': '#D1D5DB', 'Yellow Belt': '#EAB308', 'Orange Belt': '#F97316',
    'Green Belt': '#22C55E', 'Blue Belt': '#3B82F6', 'Purple Belt': '#A855F7',
    'Brown Belt': '#92400E', 'Black Belt': '#111111'
  };

  const sql = `
    UPDATE student_profiles SET
      belt_rank=?, belt_color=?, course=?, classes_attended=?, tournament_wins=?,
      attendance_rate=?, hours_trained=?, katas_learned=?, tournaments=?,
      next_belt_test=?, status=?, total_fees=?, fees_remaining=total_fees-fees_paid
    WHERE student_id=?
  `;
  db.query(sql, [
    belt_rank, beltColors[belt_rank] || belt_color, course,
    classes_attended, tournament_wins, attendance_rate, hours_trained,
    katas_learned, tournaments, next_belt_test, status, total_fees, student_id
  ], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Profile updated successfully" });
  });
};

// Delete profile
exports.deleteProfile = (req, res) => {
  const { student_id } = req.params;
  db.query("DELETE FROM student_profiles WHERE student_id = ?", [student_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Profile deleted successfully" });
  });
};

// Update fees
exports.updateFees = (req, res) => {
  const { student_id } = req.params;
  const { fees_paid, fees_remaining, last_payment_date } = req.body;
  db.query(
    "UPDATE student_profiles SET fees_paid=?, fees_remaining=?, last_payment_date=? WHERE student_id=?",
    [fees_paid, fees_remaining, last_payment_date, student_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Payment recorded successfully" });
    }
  );
};
