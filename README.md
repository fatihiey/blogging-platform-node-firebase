# Blogging Platform (Node.js + Firebase)

A simple full-stack blogging platform built using **Node.js**, **Express**, **EJS**, and **Firebase**.
The application allows users to register, log in, create blog posts, like posts, and add comments, with authentication handled via Firebase and JWT.


## 🚀 Features

* User authentication (Sign up & Login)
* Secure session handling using JWT and cookies
* Create and view blog posts
* Like blog posts
* Add comments to blog posts
* Latest blog posts displayed first
* Protected routes (only logged-in users can access main features)



## 🛠️ Tech Stack

* **Backend:** Node.js, Express
* **Frontend:** EJS, HTML, CSS
* **Authentication:** Firebase Authentication
* **Database:** Firebase Firestore
* **Storage:** Firebase Storage (optional / disabled if not upgraded)
* **Session:** JWT + cookies
* **Middleware:** Multer (file upload), Cookie-parser

---

## 📂 Project Structure

```
bloggingPlatform/
│
├── config/
│   └── firebase.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── blog.controller.js
│   └── interaction.controller.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── upload.middleware.js
│
├── routes/
│   ├── auth.routes.js
│   ├── blog.routes.js
│   └── interaction.routes.js
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   ├── home.ejs
│   └── create_post.ejs
│
├── public/
│   └──style.css
│ 
│
├── .env
├── index.js
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <repository-url>
cd bloggingPlatform
```

### 2️⃣ Install dependencies

```bash
npm init -y
npm install express firebase jsonwebtoken cookie-parser multer dotenv
npm install --save-dev nodemon


```

### 3️⃣ Create `.env` file

```env
PORT=3000
JWT_AUTH_TOKEN=your_jwt_secret

FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_APP_ID=your_app_id
```

> ⚠️ Firebase Storage requires upgrading to the Blaze plan.
> The project still functions without image upload if Storage is disabled.

---

### 4️⃣ Run the application

```bash
node index.js
```


## 🌐 Application Routes

| Route           | Method     | Description                      |
| --------------- | ---------- | -------------------------------- |
| `/signup`       | GET / POST | Register a new user              |
| `/login`        | GET / POST | Login user                       |
| `/logout`       | POST       | Logout user                      |
| `/main`         | GET        | View all blog posts (protected)  |
| `/create`       | GET        | Create new blog post (protected) |
| `/blog-created` | POST       | Save blog post                   |
| `/like`         | POST       | Like a blog post                 |
| `/comment`      | POST       | Add a comment                    |

---

## 🔐 Authentication Flow

* Firebase handles user credentials
* JWT token is generated on login
* JWT stored in HTTP-only cookie
* Protected routes verified using middleware
* Logout clears authentication cookie

---

## 🎨 UI Design Notes

* Dark theme for main pages
* Light blue background for login & signup pages
* Centered authentication forms
* Clear navigation with color-coded links
* Responsive and readable layout

---

## 📌 Future Improvements (Optional)

* Pagination for blog posts
* User-specific posts
* Delete / edit blog posts
* Improved comment moderation
* Profile page

---

## 👩‍💻 Author

**Fatihah**
Backend Development Project 

---

## 📄 License

This project is for educational purposes.
