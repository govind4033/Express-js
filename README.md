# 📚 Library Management System API

This is a **Library Management Backend API** built using Node.js, Express, and MongoDB.
It manages users, books, subscriptions, and fine calculations.

---

## 🚀 Features

* Manage Users (CRUD)
* Manage Books (CRUD)
* Issue & Track Books
* Subscription Handling
* Fine/Penalty Calculation

---

## 📌 API Routes

### 👤 Users

#### `/users`

* **GET** → Get all users
* **POST** → Register a new user

#### `/users/{id}`

* **GET** → Get user by ID
* **PUT** → Update user by ID
* **DELETE** → Delete user by ID

  * ❗ Check:

    * If user has issued books
    * If any fine/penalty is pending

#### `/users/subscription-details/{id}`

* **GET** → Get subscription details:

  * Subscription start date
  * Valid till date
  * Fine (if any)

---

### 📖 Books

#### `/books`

* **GET** → Get all books
* **POST** → Add a new book

#### `/books/{id}`

* **GET** → Get book by ID
* **PUT** → Update book
* **DELETE** → Delete book

---

### 📦 Issued Books

#### `/books/issued`

* **GET** → Get all issued books

#### `/books/issued/withFine`

* **GET** → Get issued books with calculated fine

---

## 💳 Subscription Types

| Type     | Duration  |
| -------- | --------- |
| Basic    | 3 Months  |
| Standard | 6 Months  |
| Premium  | 12 Months |

---

## 💰 Fine Rules

* Missed **renewal date** → $100
* Missed **subscription** → $100
* Missed **both** → $200

---

## ⚙️ Setup & Installation

```bash
npm init
npm install express
npm install nodemon --save-dev
npm install mongoose mongodb
npm install dotenv
```

---

## ▶️ Run the Application

```bash
npm run dev
```

---

## 🔄 Restore Dependencies

```bash
npm install
```

---

## 🗄️ MongoDB Connection

```bash
mongodb+srv://<username>:<password>@cluster0.v4yias1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

---

## 🏗️ Architecture

### MVC Pattern

* **Model (M)** → Defines MongoDB structure
* **View (V)** → Frontend (if any)
* **Controller (C)** → Handles logic of routes

---

## 📦 DTO (Data Transfer Object)

Used to structure and transfer data between layers cleanly.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## 📌 Notes

* Ensure `.env` file is used for sensitive data (DB credentials)
* Always validate user input
* Handle errors properly for production-ready API

---
