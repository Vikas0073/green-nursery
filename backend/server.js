const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bcrypt = require("bcryptjs");

const connectDB = require("./config/db");
const User = require("./models/User");

connectDB();

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use("/uploads", express.static("uploads"));

app.use(express.json());

// 🔐 AUTO-SEED ADMIN USER
const seedAdmin = async () => {
  try {
    const adminEmail = "admin";

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("123", 10);

      await User.create({
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        isAdmin: true
      });

      console.log("✅ Admin user created (admin / 123)");
    } else {
      console.log("ℹ️ Admin user already exists");
    }
  } catch (err) {
    console.error("Admin seed error:", err);
  }
};

seedAdmin();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/plants", require("./routes/plantRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
