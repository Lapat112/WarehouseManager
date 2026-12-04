# WarehouseManager
### Warehouse Management System

WarehouseManager is a warehouse management application developed to manage warehouse operations and structured business data through a web-based interface.

The project focuses on full-stack application development, backend API integration, database management, and system architecture. It is also designed to work as a client application within a centralized backend infrastructure using an API Gateway.

## Overview

WarehouseManager is part of a larger system architecture designed to support multiple client applications through shared backend services.

Instead of having each application communicate directly with individual backend services, the system uses a centralized API Gateway to manage communication between clients and backend services.

This approach helps organize backend responsibilities, centralize API communication, and make the overall architecture easier to maintain and extend.

## System Architecture

The application is designed to integrate with a centralized infrastructure:

- **Frontend Applications:** CareerHub and WarehouseManager.
- **Load Balancer:** Nginx handles incoming traffic.
- **API Gateway:** Centralized entry point for backend communication.
- **Backend Services:** History, ShowData, Upload, and User services.
- **Databases:** PostgreSQL and MySQL, separated according to service responsibilities.

### Architecture Flow

```text
        Client Applications
        ┌───────────────┐
        │  CareerHub    │
        ├───────────────┤
        │ Warehouse     │
        │ Manager       │
        └───────┬───────┘
                │
                ▼
        ┌───────────────┐
        │     Nginx     │
        │ Load Balancer │
        └───────┬───────┘
                │
                ▼
        ┌───────────────┐
        │  API Gateway  │
        └───────┬───────┘
                │
       ┌────────┼────────┬────────┐
       ▼        ▼        ▼        ▼
    History  ShowData  Upload    User
       │        │        │        │
       └────────┴────────┘        │
                │                 │
           PostgreSQL           MySQL
```

## Key Technical Concepts

### 1. Client–Server Architecture
- React-based frontend application.
- Communicates with backend services through APIs.
- Separates frontend responsibilities from backend business logic.

### 2. Centralized API Gateway
- Uses a centralized API entry point.
- Routes requests to the appropriate backend services.
- Supports integration between multiple client applications.
- Reduces direct dependencies between frontend applications and individual backend services.

### 3. Microservices Architecture
The backend infrastructure separates responsibilities into independent services:

| Service | Responsibility |
|---|---|
| History | Activity history management |
| ShowData | Data retrieval |
| Upload | Data upload and processing |
| User | User-related operations |

### 4. Database Architecture
Uses separate database systems according to service responsibilities:

- PostgreSQL: History, ShowData, and Upload services.
- MySQL: User service.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Programming Language | TypeScript |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MySQL |
| API Communication | REST API |
| Infrastructure | Nginx |
| Architecture | API Gateway, Microservices |

## What I Learned

Through this project, I gained practical experience in:

- Developing full-stack applications using React and TypeScript.
- Building backend APIs using Node.js and Express.js.
- Working with relational databases and database integration.
- Understanding client-server communication.
- Designing centralized API Gateway architecture.
- Separating backend responsibilities into independent services.
- Integrating multiple applications into a shared backend infrastructure.

## Related Project

**CareerHub** — A Job Recruitment and Talent Search Platform.

WarehouseManager and CareerHub are designed as separate client applications that can communicate with a shared backend infrastructure.

---

**Developer:** Lapat112  
**Repository:** [WarehouseManager](https://github.com/Lapat112/WarehouseManager)
