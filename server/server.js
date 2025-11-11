import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Mock database
const users = [];

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: Date.now().toString(),
      email,
      name,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(user);

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard API Routes
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  res.json({
    totalRevenue: 45231.89,
    subscriptions: 2350,
    sales: 12234,
    activeUsers: 573,
    revenueChange: 20.1,
    subscriptionsChange: 180.1,
    salesChange: 19,
    activeUsersChange: 201
  });
});

app.get('/api/dashboard/revenue-chart', authenticateToken, (req, res) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = months.map(month => ({
    name: month,
    revenue: Math.floor(Math.random() * 5000) + 1000,
    expenses: Math.floor(Math.random() * 3000) + 500
  }));
  res.json(data);
});

app.get('/api/dashboard/recent-sales', authenticateToken, (req, res) => {
  const sales = [
    { id: 1, customer: 'Olivia Martin', email: 'olivia.martin@email.com', amount: 1999.00 },
    { id: 2, customer: 'Jackson Lee', email: 'jackson.lee@email.com', amount: 399.00 },
    { id: 3, customer: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: 299.00 },
    { id: 4, customer: 'William Kim', email: 'will@email.com', amount: 99.00 },
    { id: 5, customer: 'Sofia Davis', email: 'sofia.davis@email.com', amount: 399.00 }
  ];
  res.json(sales);
});

app.get('/api/dashboard/activity', authenticateToken, (req, res) => {
  const activities = [
    { id: 1, action: 'New user registered', user: 'John Doe', time: '2 minutes ago' },
    { id: 2, action: 'Payment received', user: 'Jane Smith', time: '10 minutes ago' },
    { id: 3, action: 'New subscription', user: 'Mike Johnson', time: '1 hour ago' },
    { id: 4, action: 'Support ticket created', user: 'Sarah Wilson', time: '2 hours ago' },
    { id: 5, action: 'User upgraded plan', user: 'Tom Brown', time: '3 hours ago' }
  ];
  res.json(activities);
});

app.get('/api/dashboard/user-analytics', authenticateToken, (req, res) => {
  const data = [
    { name: 'Mon', users: 4000 },
    { name: 'Tue', users: 3000 },
    { name: 'Wed', users: 5000 },
    { name: 'Thu', users: 2780 },
    { name: 'Fri', users: 1890 },
    { name: 'Sat', users: 2390 },
    { name: 'Sun', users: 3490 }
  ];
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
