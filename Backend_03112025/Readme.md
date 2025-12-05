# 📝 Master Todo API – Flask Backend


A clean, modular, and production-ready **Todo Application Backend** built using **Flask**.  

This backend is designed with industry-standard practices such as App Factory Pattern, Blueprints, RESTX documentation, JWT authentication, and clean service-layer architecture.  

---

# **🔗 Live: [https://master-todo-app-xf4p.vercel.app/](https://master-todo-app-xf4p.vercel.app/)**


---
## 🚀 Features

  
- 🔐 **JWT Authentication & Authorization**

- ✉️ Email OTP verification (Register / Forgot Password)

- 🔑 Password Reset + Change Password

- 📌 CRUD APIs for Todos

- 🔄 Filtering (Completed / Pending)

- 🧹 Soft Delete Handling

- 🧪 Schema Validation using Marshmallow

- 🗄️ Persistent storage using MySQL + SQLAlchemy ORM

- 📝 API Documentation using Swagger (RESTX)

- 🔧 Database migrations via Flask-Migrate

- 🌍 CORS enabled for frontend communication

- 🧱 Modular & scalable folder structure
---
## 📦 Tech Stack

### **Backend Framework**

- Flask

  


### **Authentication**

- Flask-JWT-Extended

### **Database & Migrations**

- Flask-SQLAlchemy  
- Flask-Migrate  

### **Validation**

- Flask-Marshmallow / Marshmallow  

### **Emails**

- Flask-Mail  

### **API Documentation**

- Flask-RESTX (Swagger UI)  

### **CORS**

- Flask-CORS    

---

  

## 📁 Project Structure  
  

```
Backend_03112025
├── app/
│   ├── models/
│   │   ├── auth_models.py
│   │   └── todo_model.py
│   ├── routes/
│   │   ├── auth.py
│   │   ├── home.py
│   │   └── todo.py
│   ├── schemas/
│   │   ├── auth_schema.py
│   │   └── todo_schema.py
│   ├── services/
│   │   ├── auth_service.py
│   │   └── todo_service.py
│   ├── swagger_models/
│   │   ├── auth_models.py
│   │   └── todo_models.py
│   ├── utils/
│   │   ├── otp_generator.py
│   │   ├── send_email.py
│   │   └── time_conversion.py
│   ├── **init**.py
│   ├── config.py
│   ├── errors.py
│   └── extensions.py
├── migrations/
├── requirements.txt
├── run.py
├── vercel.json
└── .gitignore 
```

  This structure follows a clean separation of concerns:  

- **routes/** → Request handlers  
- **services/** → Business logic  
- **models/** → Database models  
- **schemas/** → Marshmallow validation  
- **swagger_models/** → API documentation  
- **utils/** → Utility helpers  
- **extensions.py** → All Flask extensions initialized in one place  
- **errors.py** → Global API error handling    
---
## ⚙️ Installation & Setup


### **1️⃣ Clone the Repository**

```sh
git clone https://github.com/sachinsaini7870/Master_Todo_App.git
cd Master_Todo_App/Backend_03112025
````

  
### **2️⃣ Create Virtual Environment**

  
```sh
python -m venv venv
```

Activate it:  


**Windows** 

```sh
venv\Scripts\activate
```


**Mac / Linux** 

```sh
source venv/bin/activate
```
 

### **3️⃣ Install Dependencies**  

```sh
pip install -r requirements.txt
```
 
---
## 🔐 Environment Variables  

Create a **.env** file in the root:  

```
ENV_TYPE=development
  

# MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=todo_db
DB_PORT=database_port
  

# JWT
JWT_SECRET_KEY=your_jwt_secret_key
  

# Email Settings
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_FROM=your_email@gmail.com
  

# Frontend Reset Password URL
REACT_APP_FRONT_URL=http://localhost:3000

```

---
 
## 🗄️ Database Setup (MySQL)

  
### **1️⃣ Create Database**
  
```sql
CREATE DATABASE todo_db;
```

### **2️⃣ Run Migrations**  

```sh
flask db upgrade
```

  
---
 
## ▶️ Running the Server

  
Start the application:

```sh
python run.py
```

  

Server will run at:  

```
http://localhost:5000
```

  

Swagger Docs: 

```
http://localhost:5000/api/docs
```
 
---
  
## 🌐 API Base URL
  

```
http://localhost:5000
```

  All API endpoints start from this base. 

---
 
## 📮 API Endpoints (Summary)  

### **Auth Routes**
  
| Method | Endpoint                            | Description       |
| ------ | ----------------------------------- | ----------------- |
| POST   | `/api/auth/register`                | Register new user |
| POST   | `/api/auth/login`                   | Login             |
| POST   | `/api/auth/resend-registration-otp` | Resend OTP        |
| POST   | `/api/auth/verify-register-otp`     | Verify Email OTP  |
| POST   | `/api/auth/forgot-password`         | Send reset link   |
| POST   | `/api/auth/reset-password`          | Reset password    |
| POST   | `/api/auth/change-password`         | Change password   |

### **Home Routes**
  

| Method  | Endpoint   | Description      |
| ------- | ---------- | ---------------- |
| GET     | `/`        | Home route       |
| GET     | `/health`  | DB health check  |

### **Todo Routes**  

| Method  | Endpoint                      | Description      |
| ------- | ----------------------------- | ---------------- |
| POST    | `/api/todos`                  | Create Todo      |
| GET     | `/api/todos`                  | List Todos       |
| GET     | `/api/todos?completed=true`   | Completed Todos  |
| GET     | `/api/todos?completed=false`  | Pending Todos    |
| GET     | `/api/todos/<id>`             | Get Todo by ID   |
| PUT     | `/api/todos/<id>`             | Update Todo      |
| DELETE  | `/api/todos/<id>`             | Delete Todo      |

---
## 📘 Swagger API Documentation
  

Provided via **Flask-RESTX**: 

```
http://localhost:5000/api/docs
```

  
This includes: 

* Models
* Payload schema
* All endpoints
* Automatic validation
* Live API tester  
---
## ☁️ Deployment Notes
  

This backend is compatible with:

* Vercel (via vercel.json)
* Render
* Railway
* AWS EC2
* Docker
* VPS hosting  

Ensure:  

* DB is set to UTC
* CORS is configured for production frontend 

---
## ⭐ Contributing  

Pull Requests are welcome!

Please open an issue for bugs or feature suggestions.  

---
## ❤️ Acknowledgements  

Built with ❤️ using Flask and modern backend practices.

  
---

