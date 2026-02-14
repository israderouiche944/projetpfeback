require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/utilisateurRoutes");

const app = express();

app.use(cors());
app.use(express.json());
connectDB();
app.get("/ping", (req, res) => {
  res.json({ message: "pong" });
});

app.use("/auth", authRoutes);
app.use("/user",userRoutes );

const PORT = process.env.PORT || 3000;
 app.listen(PORT, "0.0.0.0", () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
