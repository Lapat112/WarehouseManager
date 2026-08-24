import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import mysql, { RowDataPacket } from "mysql2/promise";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";


const app = express();
const PORT = 7000;

dotenv.config();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());

const db = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "muktard41154",
  database: "dashbordproducts",
});

const JWT_SECRET = process.env.JWT_SECRET!;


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
      "SELECT * FROM user WHERE Email = ?   ",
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
    
    // สร้าง JWT Token
    const token = jwt.sign(
      {
        id: user.id,
        firstName: user.firstName,
        role: user.role || "user",
      },
      JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );


      res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });



    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        Email: user.Email,
        firstName: user.firstName,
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


//ตรวจ Cookies//

app.get("/api/profile", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    return res.status(200).json({
      success: true,
      user: decoded,
    });
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
});

const verifyToken = (req: any, res: any, next: any) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};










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