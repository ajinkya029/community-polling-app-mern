# 🗳️ Community Polling App

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-4-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A full-stack **Community Polling Application** built using the MERN stack. Users can create polls, share their opinions, vote on community questions, and view real-time voting results.

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT.
- **Password Security:** Password hashing with bcrypt.
- **Create Polls:** Create polls with multiple answer options.
- **Voting System:** Authenticated users can vote once per poll.
- **Live Results:** View vote counts and percentage-based results.
- **Poll Management:** Poll creators can close or delete their polls.
- **Search Polls:** Search polls by question.
- **Filter Polls:** Filter between active and closed polls.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Seed Script:** Populate MongoDB with demo users and sample polls.

## 🛠️ Tech Stack

**Frontend**

- React.js
- React Router DOM
- Vite
- Axios
- Lucide React
- CSS3

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Development Tools**

- Git & GitHub
- npm
- Playwright

## 📸 Screenshots

### Home

![Home](./screenshots/home.png)

### Login

![Login](./screenshots/login.png)

### Register

![Register](./screenshots/register.png)

### Create Poll

![Create Poll](./screenshots/create-poll.png)

### Poll Details

![Poll Details](./screenshots/poll-details.png)

## 📂 Project Structure

```text
community-polling-app-mern/
│
├── client/
│   ├── scripts/
│   │   └── capture-screenshots.mjs
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── PollCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Auth.jsx
│   │   │   ├── CreatePoll.jsx
│   │   │   └── PollDetail.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Poll.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── polls.js
│   │   ├── scripts/
│   │   │   └── seed.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ajinkya029/community-polling-app-mern.git

cd community-polling-app-mern
```

### 2. Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/community_polling
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Seed Database

Run the following command inside the server directory:

```bash
npm run seed
```

This will create demo users and sample polls in MongoDB.

**Demo Credentials**

| Account | Email               | Password    |
| ------- | ------------------- | ----------- |
| Member  | member@example.com  | password123 |
| Creator | creator@example.com | password123 |

### 4. Start Backend Server

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open another terminal:

```bash
cd client

npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register user    |
| POST   | `/api/auth/login`    | Login user       |
| GET    | `/api/auth/me`       | Get current user |

### Polls

| Method | Endpoint               | Description      |
| ------ | ---------------------- | ---------------- |
| GET    | `/api/polls`           | Get all polls    |
| GET    | `/api/polls/:id`       | Get poll details |
| POST   | `/api/polls`           | Create a poll    |
| POST   | `/api/polls/:id/vote`  | Vote on a poll   |
| PATCH  | `/api/polls/:id/close` | Close a poll     |
| DELETE | `/api/polls/:id`       | Delete a poll    |

## 🔐 Security Features

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Server-side vote validation.
- Duplicate voting prevention.
- Poll ownership verification.
- Environment variables for sensitive configuration.

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

**Built with ❤️ using the MERN Stack.**
