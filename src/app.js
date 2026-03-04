const express = require('express');
const app = express();

// Import routes
const propertyRoutes = require('./modules/property/property.routes');
const bookingRoutes = require('./modules/booking/booking.routes');
const uploadRoutes = require('./modules/upload/upload.routes');
const adminRoutes = require('./modules/admin/admin.routes');

// Import middleware
const errorHandler = require('./middleware/error.middleware');

app.use(express.json());

// Test route (fudud si loo hubiyo server)
app.get('/', (req, res) => {
  res.send('Server is working!');
});

// Routes
app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/admin', adminRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;