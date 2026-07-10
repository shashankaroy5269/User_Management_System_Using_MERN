require("dotenv").config();
const express = require("express");
const cors = require("cors");
const ConnectDB = require("./app/config/db");
const cookieParser = require("cookie-parser");
ConnectDB();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


// Routes


const authRoutes = require("./app/routes/authRoutes");
const adminRoutes = require("./app/routes/adminRoutes");
const userRoutes = require("./app/routes/userRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3005;

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`Server running on http://localhost:${PORT}`);
  }
});