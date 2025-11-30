# Employee-Manager Login System

A **role-based login system** built with **React.js** (frontend), **Node.js + Express** (backend), and **MongoDB**.  
This project allows **employees** and **managers** to log in with secure authentication and role-based dashboard access.

---

## Project Overview

This project demonstrates a full-stack web application with:

- **User Authentication:** Login system with email/password.  
- **Role-Based Access:** Different dashboards for Employee and Manager.  
- **JWT Authentication:** JSON Web Tokens for secure API access.  
- **Password Hashing:** Passwords stored in MongoDB are hashed with **bcrypt**.  
- **Persistent Storage:** MongoDB stores all user data.  
- **Frontend & Backend Communication:** Axios handles HTTP requests to backend APIs.

**Use Cases:**

1. **Employee Login:** Employees can log in to view their dashboard and perform employee-specific tasks.  
2. **Manager Login:** Managers can log in to access managerial features and view all employee details.  
3. **Error Handling:** Invalid login credentials show proper error messages.  

---

## Features

- Login for **Employee** and **Manager**.
- Role-based dashboard redirection.
- Passwords securely hashed using bcrypt.
- JWT token stored in `localStorage` for session management.
- Simple, responsive UI built with React.js.
- Easy to extend with additional features like registration, CRUD operations, and more.

---

## Technologies Used

- **Frontend:** React.js, React Router DOM, Axios  
- **Backend:** Node.js, Express.js, MongoDB, Mongoose  
- **Authentication:** JWT (JSON Web Tokens)  
- **Password Security:** bcrypt  
- **Development Tools:** VS Code, MongoDB Compass  

---

## Project Structure

