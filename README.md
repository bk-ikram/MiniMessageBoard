# Mini Message Board

A simple server-rendered message board built with **Node.js**, **Express**, and **EJS** as part of The Odin Project curriculum.

## 🚀 Live Demo

👉 [https://minimessageboard-msq9.onrender.com](https://minimessageboard-msq9.onrender.com)

## 📌 Features

- View all messages on the homepage
- Create a new message via form submission
- View individual message details
- Server-side rendering with EJS
- Basic styling with custom CSS

## 🛠️ Built With

- Node.js
- Express
- EJS
- Vanilla CSS

## 📂 Project Structure
.
├── app.js
├── package.json
├── public/
│ ├── styles.css
│ └── form.css
└── views/
├── index.ejs
├── message.ejs
├── new.ejs
└── form.ejs


## ▶️ Running Locally

1. Clone the repository
2. Install dependencies:

npm install


3. Start the server:
npm start


4. Visit:
http://localhost:3000


## ⚠️ Note

Messages are stored in memory.  
They will reset when the server restarts or redeploys.

---

This project focuses on understanding:
- Express routing
- Template rendering with EJS
- Handling form submissions (POST)
- Basic deployment to Render
