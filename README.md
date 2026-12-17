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

WarehouseManager is a warehouse management system developed with React and TypeScript to manage product data and warehouse operations through a Web Application, connecting to the Backend via an API Gateway.

This project focuses on Full-Stack development, product data management, recording sales history, profit calculation, database integration, and designing a Backend system that supports working with an API Gateway and Microservices.

## Main Features

- **Product Management:** Add, edit, delete, and display product information
- **Inventory Management:** Check remaining stock quantities and track low-stock items
- **Sales Management:** Record sales data and quantities sold
- **Profit Calculation:** Calculate profit from product sales
- **Sales History:** Store and display sales history
- **Dashboard:** Display business summary information such as inventory value and profit

## System Architecture

The system consists of the following components:

- **Frontend:** Developed with React and TypeScript for displaying and managing data through a Web Application
- **Load Balancer:** Nginx distributes requests to the API Gateway
- **API Gateway:** Developed with Node.js, Express.js, and TypeScript, with a total of 3 instances
- **Backend Services:** Developed with FastAPI to handle business logic and process data
- **Database:** MySQL used to store product data and sales data

<img width="1335" height="714" alt="image" src="https://github.com/user-attachments/assets/a7b51207-ec6e-4ee9-9ad0-b57ec097afc2" />


## Key Technical Concepts

### 1. Client–Server 

- Develop the Frontend Application with React and TypeScript
- Communicate with the Backend via REST API
- Separate responsibilities between Frontend and Backend business logic

### 2. API Gateway and Load Balancing

- Use Nginx as a Load Balancer to distribute requests
- Use 3 API Gateway instances on Ports 8001, 8002, and 8003
- Develop the API Gateway with Node.js, Express.js, and TypeScript
- Manage routing to forward requests to Backend Services
- Use security middleware to handle CORS and HTTP security headers
- Use request validation to verify data before forwarding to the Backend
- Use rate limiting to restrict the number of requests

### 3. Backend 

The Backend is developed with Python and FastAPI to handle business logic and connect to the database, supporting system operations such as:

- Adding, editing, and deleting product data
- Retrieving product data for display
- Managing remaining stock quantities
- Recording sales data
- Calculating profit from sales
- Retrieving sales history data for the Dashboard

### 4. Database 

MySQL is used as the primary database to store WarehouseManager data, including:

- Product data
- Remaining stock quantities
- Pricing and product-related information
- Sales history
- Quantities sold and profit from sales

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

Install dependencies for React

```bash
npm install react react-dom
```

### 2. API Gateway

Install dependencies for API Gateway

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
npm run dev
```

### 2. Run API Gateway

```bash
npm run APIgateway
```

### 3. Run Nginx

```bash
start nginx
```
# Link Git

### CareerHub
[CareerHub](https://github.com/Lapat112/CareerHub)

### Load-balancer
[Load-balancer](https://github.com/Lapat112/Load-balancer)

### API-Gateway
[API-Gateway](https://github.com/Lapat112/API-Gateway)

### ShowData
[ShowData](https://github.com/Lapat112/ShowData)

### Upload
[Upload](https://github.com/Lapat112/Upload)

### History
[History](https://github.com/Lapat112/History)

## ER Diagram CareerHub
<img width="823" height="669" alt="image" src="https://github.com/user-attachments/assets/6156d493-d9e2-4cd0-9ebb-2572e7907c17" />


# Next Version

<img width="1269" height="547" alt="image" src="https://github.com/user-attachments/assets/ba5dae30-9903-4736-acdf-b8b7e8bffad0" />
