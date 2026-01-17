const express = require('express');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Appointment API çalışıyor ✅' });
});

app.use('/api/appointments', appointmentRoutes);

// basit hata yakalayıcı
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Server error'
  });
});

module.exports = app;
