// require('dotenv').config();
// const express  = require('express');
// const mongoose = require('mongoose');
// const cors     = require('cors');

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/stations', require('./routes/stations'));

// // Health check
// app.get('/', (req, res) => {
//   res.json({ message: 'EV Charging API running ✅' });
// });

// // Connect to MongoDB and start server
// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => {
//     console.log('✅ MongoDB connected');
//     app.listen(process.env.PORT || 3000, () => {
//       console.log(`✅ Server running on port ${process.env.PORT || 3000}`);
//     });
//   })
//   .catch(err => console.error('❌ MongoDB error:', err));
require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Global Middleware to guarantee MongoDB is fully connected BEFORE running any route logic
app.use(async (req, res, next) => {
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (mongoose.connection.readyState === 1) {
    return next();
  }
  
  try {
    console.log('🔄 Serverless container cold-start: Establishing MongoDB connection...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
    next();
  } catch (err) {
    console.error('❌ MongoDB serverless connection error:', err);
    res.status(500).json({ success: false, message: "Database connection failed", error: err.message });
  }
});

// Routes
app.use('/api/stations', require('./routes/stations'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'EV Charging API running ✅' });
});

// ONLY listen on a port if running locally. Vercel completely ignores app.listen().
if (process.env.NODE_ENV !== 'production') {
  app.listen(process.env.PORT || 3000, () => {
    console.log(`✅ Local server running on port ${process.env.PORT || 3000}`);
  });
}

module.exports = app;