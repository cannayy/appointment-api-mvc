const sequelize = require('../config/database');
const AppointmentFactory = require('./Appointment');

const Appointment = AppointmentFactory(sequelize);

module.exports = {
  sequelize,
  Appointment
};
