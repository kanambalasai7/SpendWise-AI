 <div align="center">

# 💸 SpendWise AI
### AI-Powered Expense Tracker & Group Expense Splitter

<p>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4F46E5,100:06B6D4&height=220&section=header&text=SpendWise%20AI&fontSize=48&fontColor=ffffff" alt="SpendWise AI banner" />
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-Authentication-orange" alt="JWT" />
  <img src="https://img.shields.io/badge/Gemini-AI-blueviolet" alt="Gemini AI" />
</p>

**Track expenses. Understand spending. Split shared costs.**

SpendWise AI is a full-stack MERN application for managing personal expenses, exploring spending analytics, scanning receipts with Google Gemini AI, and organizing shared group expenses.

</div>

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How Authentication Works](#-how-authentication-works)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Security Notes](#-security-notes)
- [Future Improvements](#-future-improvements)
- [Author](#-author)
- [License](#-license)

---

## 🚀 Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected frontend routes and backend endpoints
- Password hashing with `bcryptjs`
- User-specific access to protected resources

### 💰 Expense Management
- Add, view, edit, and delete expenses
- Record expense titles, amounts, categories, and dates
- Search and filter expenses where supported by the interface
- Review personal expense history

### 🤖 AI Receipt Scanner
- Upload a receipt image for processing
- Use the Google Gemini API to extract expense details such as title, amount, category, and date
- Review extracted information before using it in expense tracking

### 📊 Analytics Dashboard
- Visualize spending with charts built using Recharts
- Review category-wise expense distribution
- Explore weekly and monthly spending trends
- View summary cards and spending insights

### 👥 Group Expense Management
- Organize shared expenses in groups
- Record group expenses and view group-related information
- Support shared-cost tracking inspired by Splitwise

### 👤 Profile and Insights
- View profile-related information
- Review available expense summaries and spending insights

> **Note:** Available features depend on the current implementation. Verify each feature in the running application before describing it as production-ready.

---

## 🛠 Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, React Router DOM, CSS |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| AI Integration | Google Gemini API |
| File Handling | Multer |
| Configuration | dotenv |
| API / Networking | REST APIs and the project's API service |

---

## 📂 Project Structure

```text
SpendWise-AI/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🔑 How Authentication Works

1. A user registers or logs in.
2. The backend validates the credentials.
3. The backend issues a JWT.
4. The frontend sends the token in the `Authorization: Bearer <token>` header for protected API requests.
5. Authentication middleware verifies the token and identifies the current user.
6. Protected routes use the authenticated user's identity to authorize data access.

**Important:** Every user-owned database query must enforce ownership on the backend. A valid JWT alone does not guarantee data isolation.

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) compatible with the project dependencies
- npm
- [MongoDB](https://www.mongodb.com/) local instance or MongoDB Atlas account
- A Google Gemini API key for receipt scanning

### 1. Clone the Repository

```bash
git clone https://github.com/khushboorajpoot18/SpendWise-AI.git
cd SpendWise-AI
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
```

Replace the example values with your own credentials. Do not commit this `.env` file.

Start the backend:

```bash
npm run dev
```

If the backend `package.json` does not define a `dev` script, run `npm run` to inspect the available scripts.

### 3. Configure the Frontend

Open a **second terminal** in the project root directory (`SpendWise-AI/`):

```bash
npm install
npm run dev
```

Vite will print a local URL in the terminal, commonly `http://localhost:5173`. Open the URL shown by your terminal.

Keep both frontend and backend terminals running while using the application.

---

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Port used by the Express server |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `GEMINI_API_KEY` | Google Gemini API credential |

Never publish real API keys, database credentials, JWT secrets, or user tokens. If a credential is accidentally exposed, revoke or rotate it.

---

## 📜 Available Scripts

Run these commands from the appropriate directory:

| Directory | Command | Purpose |
|---|---|---|
| Project root | `npm run dev` | Start the Vite development server |
| Project root | `npm run build` | Build the frontend for production |
| Project root | `npm run lint` | Run ESLint if configured |
| `backend/` | `npm run dev` | Start the backend in development if configured |

Run `npm run` in either directory to see the scripts available in that `package.json`.

---

## 🛡 Security Notes

- Keep `.env` files out of Git.
- Never log JWT secrets, bearer tokens, passwords, or API keys.
- Use a strong, randomly generated `JWT_SECRET`.
- Validate and authorize requests on the backend.
- Ensure database operations restrict access to the authenticated user's records.
- Review file-upload validation and error handling before production deployment.

---

## 🔮 Future Improvements

- Budget planning and alerts
- Recurring expenses
- PDF and spreadsheet exports
- Email verification and password reset
- Cloud receipt-image storage
- Dark mode
- Multi-currency support
- Progressive Web App support

---

## 👩‍💻 Author

**Khushboo Rajpoot**  
Electronics & Communication Engineering  
Maulana Azad National Institute of Technology (MANIT), Bhopal

- GitHub: [@khushboorajpoot18](https://github.com/khushboorajpoot18)

---

## 📄 License

This project currently describes itself as MIT-licensed. If you intend to distribute it under the MIT License, add a `LICENSE` file containing the official MIT license text.

---

<div align="center">

**Made with ❤️ using React, Node.js, Express, MongoDB, and Gemini AI**

</div>
