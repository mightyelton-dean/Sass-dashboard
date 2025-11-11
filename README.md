# 🚀 SaaS Dashboard

A modern, full-stack SaaS dashboard built with React, Node.js, and Tailwind CSS. Features authentication, real-time analytics, data visualization, and a beautiful UI.

## ✨ Features

- 🔐 **Authentication** - JWT-based signup/login system
- 📊 **Analytics Dashboard** - Real-time stats and metrics
- 📈 **Data Visualization** - Interactive charts using Recharts
- 💳 **Recent Sales** - Track customer transactions
- 🎯 **Activity Feed** - Monitor user activities
- 🎨 **Modern UI** - Clean design with Tailwind CSS
- 📱 **Responsive** - Works on all devices

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Recharts
- Lucide React Icons
- Axios
- Vite

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs
- CORS

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the repository
```bash
cd "Saas dashboard"
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

**Server (.env):**
```bash
cd server
copy .env.example .env
```

Edit `server/.env`:
```
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

## 🚀 Running the Application

### Start the Backend Server
```bash
cd server
npm run dev
```
Server will run on `http://localhost:5000`

### Start the Frontend (in a new terminal)
```bash
cd client
npm run dev
```
Client will run on `http://localhost:3000`

## 📱 Usage

1. **Sign Up**: Create a new account at `/signup`
2. **Login**: Access your dashboard at `/login`
3. **Dashboard**: View analytics, charts, and metrics

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user

### Dashboard (Protected)
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/revenue-chart` - Get revenue data
- `GET /api/dashboard/recent-sales` - Get recent sales
- `GET /api/dashboard/activity` - Get activity feed
- `GET /api/dashboard/user-analytics` - Get user analytics

## 📂 Project Structure

```
saas-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── server.js           # Express server
│   ├── .env.example        # Environment template
│   └── package.json
│
└── README.md
```

## 🎨 Features in Detail

### Dashboard Components
- **Stats Cards**: Revenue, subscriptions, sales, active users
- **Revenue Chart**: Monthly revenue vs expenses
- **User Analytics**: Weekly user activity trends
- **Recent Sales**: Latest customer transactions
- **Activity Feed**: Real-time activity updates

### Authentication
- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes
- Auto-redirect for unauthenticated users

## 🔒 Security Notes

**Important for Production:**
1. Change the `JWT_SECRET` in `.env`
2. Use a real database (MongoDB, PostgreSQL, etc.)
3. Implement proper password requirements
4. Add rate limiting
5. Use HTTPS
6. Implement refresh tokens
7. Add proper error logging

## 🚀 Building for Production

### Build Frontend
```bash
cd client
npm run build
```

### Start Production Server
```bash
cd server
npm start
```

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests.

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🎯 Future Enhancements

- [ ] Add user profile management
- [ ] Implement real database integration
- [ ] Add email verification
- [ ] Create admin panel
- [ ] Add export functionality
- [ ] Implement dark mode
- [ ] Add notifications system
- [ ] Create mobile app version

## 💡 Tips

- The current implementation uses in-memory storage. Data will be lost on server restart.
- For production, integrate a proper database like MongoDB or PostgreSQL.
- Consider adding Redis for session management.

---

**Built with ❤️ using React and Node.js**
