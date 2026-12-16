# WarehouseManager
## Dashbord
<img width="1855" height="845" alt="image" src="https://github.com/user-attachments/assets/d662d648-3d10-4bfd-84a4-e53ce6f0a285" />

## Product
<img width="1881" height="851" alt="image" src="https://github.com/user-attachments/assets/31150ea1-1046-47ed-a88f-175552385340" />

## Sell Product
<img width="1881" height="848" alt="image" src="https://github.com/user-attachments/assets/18b54d93-76f4-4932-a1e8-69a4b54cde3d" />

## Add Product
<img width="1900" height="722" alt="image" src="https://github.com/user-attachments/assets/363ebd8b-f40e-4cae-bf08-b10399b9aa5d" />


# Warehouse Management System

WarehouseManager เป็นระบบบริหารจัดการคลังสินค้าที่พัฒนาด้วย React และ TypeScript เพื่อจัดการข้อมูลสินค้าและการดำเนินงานภายในคลังสินค้า ผ่าน Web Application โดยเชื่อมต่อกับ Backend ผ่าน API Gateway

โปรเจกต์นี้มุ่งเน้นการพัฒนา Full-Stack การจัดการข้อมูลสินค้า การบันทึกประวัติการขาย การคำนวณกำไร การเชื่อมต่อฐานข้อมูล และการออกแบบระบบ Backend ที่รองรับการทำงานร่วมกับ API Gateway และ Microservices

## Main Features

- **Product Management:** เพิ่ม แก้ไข ลบ และแสดงข้อมูลสินค้า
- **Inventory Management:** ตรวจสอบจำนวนสินค้าคงเหลือและติดตามสินค้าใกล้หมด
- **Sales Management:** บันทึกข้อมูลการขายและจำนวนสินค้าที่ขาย
- **Profit Calculation:** คำนวณกำไรจากการขายสินค้า
- **Sales History:** จัดเก็บและแสดงประวัติการขาย
- **Dashboard:** แสดงข้อมูลสรุปทางธุรกิจ เช่น มูลค่าสินค้าและกำไร

## System Architecture

ระบบประกอบด้วยส่วนต่าง ๆ ดังนี้

- **Frontend:** พัฒนาด้วย React และ TypeScript สำหรับแสดงผลและจัดการข้อมูลผ่าน Web Application
- **Load Balancer:** Nginx ทำหน้าที่กระจาย Request ไปยัง API Gateway
- **API Gateway:** พัฒนาด้วย Node.js, Express.js และ TypeScript มีทั้งหมด 3 Instances
- **Backend Services:** พัฒนาด้วย FastAPI เพื่อจัดการ Business Logic และประมวลผลข้อมูล
- **Database:** MySQL ใช้จัดเก็บข้อมูลสินค้าและข้อมูลการขาย

<img width="1335" height="714" alt="image" src="https://github.com/user-attachments/assets/a7b51207-ec6e-4ee9-9ad0-b57ec097afc2" />


## Key Technical Concepts

### 1. Client–Server 

- พัฒนา Frontend Application ด้วย React และ TypeScript
- ติดต่อกับ Backend ผ่าน REST API
- แยกการทำงานระหว่าง Frontend และ Backend Business Logic

### 2. API Gateway and Load Balancing

- ใช้ Nginx เป็น Load Balancer สำหรับกระจาย Request
- ใช้ API Gateway จำนวน 3 Instances บน Port 8001, 8002 และ 8003
- พัฒนา API Gateway ด้วย Node.js, Express.js และ TypeScript
- จัดการ Routing เพื่อส่ง Request ไปยัง Backend Services
- ใช้ Security Middleware เพื่อจัดการ CORS และ HTTP Security Headers
- ใช้ Request Validation เพื่อตรวจสอบข้อมูลก่อนส่งไปยัง Backend
- ใช้ Rate Limiting เพื่อจำกัดจำนวน Request

### 3. Backend 

Backend พัฒนาด้วย Python และ FastAPI เพื่อจัดการ Business Logic และเชื่อมต่อกับฐานข้อมูล โดยรองรับการทำงานของระบบ เช่น

- การเพิ่ม แก้ไข และลบข้อมูลสินค้า
- การดึงข้อมูลสินค้าเพื่อแสดงผล
- การจัดการจำนวนสินค้าคงเหลือ
- การบันทึกข้อมูลการขาย
- การคำนวณกำไรจากการขาย
- การดึงข้อมูลประวัติการขายสำหรับ Dashboard

### 4. Database 

ใช้ MySQL เป็นฐานข้อมูลหลักสำหรับจัดเก็บข้อมูลของ WarehouseManager ได้แก่

- ข้อมูลสินค้า
- จำนวนสินค้าคงเหลือ
- ราคาและข้อมูลที่เกี่ยวข้องกับสินค้า
- ประวัติการขาย
- จำนวนสินค้าที่ขายและกำไรจากการขาย

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, TypeScript |
| Backend | Python, FastAPI |
| API Gateway | Node.js, Express.js, TypeScript |
| Database | MySQL |
| API Communication | REST API |
| Load Balancer | Nginx |

## Installation

### 1. Frontend (React)

ติดตั้ง Dependencies สำหรับ React

```bash
npm install react react-dom
```

### 2. API Gateway

ติดตั้ง Dependencies สำหรับ API Gateway

```bash
npm install next react react-dom
```

### 3. Backend (FastAPI)

ติดตั้ง Python Dependencies

```bash
pip install fastapi uvicorn mysql-connector-python python-dotenv
```

## Running the Application

### 1. Run Frontend (React)

```bash
npm start
```

### 2. Run API Gateway

```bash
npm run APIgateway
```

### 3. Run Backend (FastAPI)

```bash
uvicorn main:app --reload --port 9500
```

### 4. Run Nginx

```bash
start nginx
```
