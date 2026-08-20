import express from "express";
import cors from "cors";
import https from "https";
import fs from "fs";
import mysql, { RowDataPacket } from "mysql2/promise";
import rateLimit from "express-rate-limit";


const db = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "muktard41154",
  database: "dashbordproducts",
});

const app = express();
const PORT = 7000;

app.use(express.json());
app.use(cors());



const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 นาที
  max: 5,              // Login ได้สูงสุด 5 ครั้ง
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});





app.get("/", (req, res) => {
  res.json({
    message: "API User is runing",
  });
});





// LOGIN Zone

app.post("/api/login", loginLimiter , async (req, res) => {
  try {
    const { Email, Password: password } = req.body;   // แก้ตรงนี้

    if (!Email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password required",
      });
    }

    const [result] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM user WHERE Email = ? ",
      [Email]
    );

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Email หรือ Password ไม่ถูกต้อง",
      });
    }

    const user = result[0];
    if (user.Password !== password) {
      return res.status(401).json({
        success: false,
        message: "Email หรือ Password ไม่ถูกต้อง",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        Email: user.Email,
        name: user.name,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});








//Register Zone

//Add UserRegiter
app.post("/API/UserRegister", async (req, res) => {
  const { firstName, lastName, Email } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO userregister (firstName, lastName, Email) VALUES (?, ?, ?)",
      [firstName, lastName, Email]
    );

    res.json({
      message: "เพิ่มข้อมูลสำเร็จ",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "เพิ่มข้อมูลไม่สำเร็จ",
      error,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});