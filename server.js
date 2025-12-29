const express = require('express');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config({ path: 'env/.env.development' });
require("./services/indiaMartLeadService");

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const leadRoutes = require('./routes/leadRoutes');
const lutRoutes = require('./routes/lutRoutes');
const callLogRoutes = require("./routes/callLogRoutes");
const indiaMartWebhookRoutes = require("./routes/indiaMartWebhookRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const telecallerReportRoutes = require("./routes/telecallerReportRoutes");
const telecallerMessageRoutes = require("./routes/telecallerMessageRoutes");

const { authenticate } = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ✅ Trust proxy so express-rate-limit can use X-Forwarded-For
// 1 = trust first proxy hop (common for AWS, Vercel, Heroku, etc.)
app.set('trust proxy', 1);

// Security & CORS
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(cookieParser());

// ✅ Body parsers (order matters)
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for IndiaMART form data

// ✅ Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later'
});
app.use(limiter);

// ✅ Database connection
const pool = require('./db');
pool.connect()
  .then(() => console.log('✅ Connected to DB'))
  .catch((err) => console.error('❌ DB Connection Error:', err));

// ✅ Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticate, userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/lut', lutRoutes);
app.use('/api/call-logs', callLogRoutes);
app.use('/api', indiaMartWebhookRoutes);
app.use('/api/admin', adminDashboardRoutes);
app.use('/api/telecaller-reports',telecallerReportRoutes);
app.use('/api/messages', telecallerMessageRoutes);


// Default route
app.get('/', (req, res) => {
  res.json({ message: 'hello users' });
});

// Error handler
app.use(errorHandler);

// Export app for Vercel / Lambda
module.exports = app;

// Local server only
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📎 API Docs: http://localhost:${PORT}/api-docs`);
  });
}
