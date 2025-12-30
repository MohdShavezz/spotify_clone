const express = require('express');
const cors = require('cors');
const connectDB = require('./db/connectDB');
const dotenv=require('dotenv')
const cookieParser=require('cookie-parser')
const app = express();
dotenv.config()
connectDB();

// MIDDLEWARES 
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,              // allow cookies/sessions
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ROUTES
app.use('/api/auth', require('./routes/auth.js'));
app.use('/api/songs', require('./routes/songs.js'));

const PORT=process.env.PORT||5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});