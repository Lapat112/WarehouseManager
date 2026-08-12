import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "muktard41154",
  database: "dashbordproducts",
});

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    message: "API is running Tyscript",
  });
});

app.get("/API/Testolo", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM dashbordproducts.salestimeproject;"
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: "พัง",
    });
  }
});

app.post("/API/additem", async (req, res) => {

  const { Name, Details } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO salestimeproject (Name, Details) VALUES (?, ?)",
      [Name, Details]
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