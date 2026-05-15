const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const admissionRoutes = require("./routes/admissionRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admissions", admissionRoutes);
app.use("/api/profiles", profileRoutes);

app.get("/", (req, res) => res.send("API is running..."));

app.listen(5000, () => console.log("Server running on port 5000"));
