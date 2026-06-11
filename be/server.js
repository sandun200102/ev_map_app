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

// Routes (Kept exactly the same)
app.use('/api/stations', require('./routes/stations'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'EV Charging API running ✅' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    // ONLY listen if running locally. Vercel handles the serverless execution.
    if (process.env.NODE_ENV !== 'production') {
      app.listen(process.env.PORT || 3000, () => {
        console.log(`✅ Local server running on port ${process.env.PORT || 3000}`);
      });
    }
  })
  .catch(err => console.error('❌ MongoDB error:', err));

// Export for Vercel
module.exports = app;