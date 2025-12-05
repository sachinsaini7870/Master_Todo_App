# 📌 **Todo App – React Frontend (Data Router, Axios, Auth, Filtering, OTP)**


# **🔗 Live: [https://master-todo-app.vercel.app/](https://master-todo-app.vercel.app/)**

A full-featured **Todo Application Frontend** built using **React**, **React Router DOM (Data Router)**, **Axios**, **Date-Fns** and modern architecture patterns.  
This app implements:

✔ User Authentication (Login, Signup, OTP, Reset Password)  
✔ Protected Routes  
✔ Todo CRUD (Create, List, Edit, Delete)  
✔ Toggle todo completed state  
✔ Filter todos by completion state  
✔ Global error boundary  
✔ Route-level loaders & actions  
✔ Axios API integration  
✔ LocalStorage token management

This is a **production-grade feature-based architecture** using modern React Router (v6.4+) Data API.

---

# 🚀 **Features**

### ✅ Authentication

- Signup with OTP verification    
- Resend OTP with attempt limit    
- Login with token    
- Forgot Password + Reset    
- Change Password    
- Session stored via **localStorage**    

### ✅ Todo Management

- Create Todo    
- Edit Todo    
- Delete Todo    
- Toggle Completed    
- Filter by: All / Completed / Pending    
- View details    

### ✅ Protected Sections

- Must be logged in to access `/todos/*`    

### ✅ Routing (React Router Data API)

- Loaders for preloading data    
- Actions for submitting form data    
- Nested routes    
- Error boundaries    
- Layout routing    
- `<Form method="post">    
- `<fetcher>` for non-navigating API calls    

### ✅ Tech Used

- React    
- React Router DOM    
- Axios    
- Date-Fns    
- Context API (Auth)    
- LocalStorage    
- CSS    

---

# 📁 **Project Architecture**

This project uses a **feature-based folder structure**, suitable for medium to large React apps.

```
src/
  App.js
  routes/
    index.js
    todoRoutes.js
    authRoutes.js
    actions/
    loaders/
  api/
    api.js
    authApi.js
    todoApi.js
  Modules/
    auth/
    todo/
    layouts/
    components/
  assets/
  styles/
```

This structure keeps routing, API logic, components, and pages logically separated.

---

# 🛠 **Installation & Setup**

### 1️⃣ Clone the repository

```sh
git clone https://github.com/sachinsaini7870/Master_Todo_App.git
cd Master_Todo_App/frontend_14112025
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Create `.env` file

Create a new `.env` file in root:

```
REACT_APP_API_BASE_URL=http://127.0.0.1:5000
```

### 4️⃣ Run the development server

```sh
npm start
```

React will run at:

```
http://localhost:3000
```

---

# 📦 **Packages Used**

### **Primary Dependencies**

|Package|Description|
|---|---|
|**react**|UI library|
|**react-router-dom**|Routing (with Data Router)|
|**axios**|API calls|
|**date-fns**|Date formatting|
|**localStorage**|Token + Email storage|

---

# 🔗 **Routing Overview**

The project uses **React Router v6.4+ Data APIs**, including:

- `Component`, `path`, `children`, `ErrorBoundary`    
- `loader` → fetch data BEFORE render    
- `action` → handle form submissions    
- `<Form method="post">` → auto calls action    
- `<fetcher>` → submit without navigation    
- `<Outlet>` → nested routes    
- `redirect()` → for auth protection    
- `useNavigate`, `useNavigation`    
- `useFetcher`, `useActionData`, `useLoaderData`    
- `useParams`    

---

# 🔥 **Authentication Routes**

```txt
/auth/login
/auth/signup
/auth/verify-signup
/auth/resend-otp
/auth/forgot
/auth/reset-password/:token
```

### Features:

- OTP-based signup    
- Resend OTP with backend attempt limit    
- Forgot password & reset    
- Error handling in same component using `useActionData()` and `useFetcher()`    

---

# 🧩 **Todo Routes**

```txt
/todos/list
/todos/create
/todos/:id
/todos/:id/edit
/todos/:id/delete
/todos/:id/toggle
/todos/change-password
```

### Features:

- Loaders load todos before render    
- Actions handle creation, updating, deletion    
- Filters support `?completed=true/false`    
- Protected routes using `protectedLoader`    

---

# 🔒 **Protected Route Logic**

```js
export async function protectedLoader() {
    const token = localStorage.getItem("token");
    if (!token) return redirect("/auth/login");
    return null;
}
```

Every `/todos/*` route uses this loader.

---

# 🌐 **Axios Configuration**

Axios instance auto-attaches token to every request:

```js
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

Located at:

```
src/api/api.js
```

---

# 🧠 **Key Concepts Used**

### ✔ React Router Data APIs

- Route loaders    
- Form actions    
- Fetcher (submit without navigation)    
- Redirects    
- Error boundaries    

### ✔ Context API

- Manage authenticated state    
- Shared auth state across app    

### ✔ LocalStorage

- Save token    
- Save email temporarily (for OTP flow)    

### ✔ Date-fns

- Used for dates in todo list    
- Format timestamps    

---

# ▶️ **How to Run the Backend**

You must have a backend running at URL:

```
REACT_APP_API_BASE_URL=http://127.0.0.1:5000
```

Backend routes expected:

```
/api/auth/login
/api/auth/register
/api/auth/verify-register-otp
/api/auth/resend-registration-otp
/api/auth/forgot-password
/api/auth/reset-password
/api/auth/change-password

/api/todos/
```

---

# 🤝 **Contributing**

Contributions are welcome!  
Open issues or submit PRs.

---

# ⭐ **Author**

**Your Name**  
🔗 GitHub: [https://github.com/sachinsaini7870](https://github.com/sachinsaini7870)

---

# 🚀 **Final Notes**

This project demonstrates modern React app architecture using:

- Feature-based structure    
- Full data-driven routing    
- Actions/Loaders    
- Auth token management    
- OTP flow    
- Todo CRUD    
- Protected routes    
- Realistic codebase structure    

A great reference for learning production-grade React.

---
