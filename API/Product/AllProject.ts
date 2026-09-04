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


// ===============================
// TEST API
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "API is running Tyscript",
  });
});



// ===============================
//  Dashbord
// ===============================

app.get("/Dashbord/totalprice", async (req, res) => {
  try {
    const [rows] = await db.query(`
          SELECT 
            SUM(Remaining * Price) AS totalPrice,
            SUM(Remaining) AS totalRemaining
          FROM dashbordproducts.product;
      `);

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "เกิดข้อผิดพลาดในการดึงข้อมูล"
    });
  }
});


app.get("/Dashbord/Profit", async (req, res) => {
  try {
    const [rows] = await db.query(
       "SELECT * FROM dashbordproducts.selltrace;"
    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "เกิดข้อผิดพลาด"
    });
  }
});

// ===============================
//  Product
// ===============================

app.get("/Product", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM dashbordproducts.product;"
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: "พัง",
    });
  }
});






app.delete("/Product/:item_id", async (req, res) => {
  try {
    const item_id = Number(req.params.item_id);

    const [result] = await db.execute(
      "DELETE FROM dashbordproducts.product WHERE id = ?",
      [item_id]
    );

    res.json({
      message: "Delete success"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Delete failed"
    });
  }
});


app.put("/Product/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const { Name, Remaining, Price } = req.body;

    const [result] = await db.execute(
      `UPDATE dashbordproducts.productSET Name = ?, Remaining = ?, Price = ? WHERE id = ?`,
      [Name, Remaining, Price, id]
    );

    res.json({
      message: "Update success"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Update failed"
    });

  }
});

// ===============================
// ADD AddProduct
// ===============================

app.post("/AddProduct", async (req, res) => {
  const { Name, Remaining , Price } = req.body;

  try {
    const [result] = await db.execute(
      "INSERT INTO product (Name, Remaining,Price) VALUES (?, ?, ?)",
      [Name, Remaining, Price]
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


// ===============================
//  SellProduct
// ===============================
app.post("/SellProduct/SalesRecord", async (req, res) => {

  const {Name, QuantitySold,Profit,Day} = req.body;

  try {

    const [SellProduct] = await db.execute(
      "INSERT INTO selltrace (Name, QuantitySold, Profit, Day) VALUES (?, ?, ?, ?)",
      [Name, QuantitySold, Profit, Day]
    );

    res.json({
      message: "เพิ่มข้อมูลสำเร็จ",
      SellProduct,
    });

  } catch (error) {

    res.status(500).json({
      message: "เพิ่มข้อมูลไม่สำเร็จ",
      error,
    });

  }
});

// ===============================
// START SERVER
// ==============================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});