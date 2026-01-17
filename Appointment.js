const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Appointment = sequelize.define(
    'Appointment',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

      customerName: { type: DataTypes.STRING(120), allowNull: false },
      customerEmail: { type: DataTypes.STRING(160), allowNull: false },

      serviceName: { type: DataTypes.STRING(120), allowNull: false },

      // randevu zamanı
      appointmentAt: { type: DataTypes.DATE, allowNull: false },

      // scheduled | cancelled | completed
      status: {
        type: DataTypes.ENUM('scheduled', 'cancelled', 'completed'),
        allowNull: false,
        defaultValue: 'scheduled'
      },

      note: { type: DataTypes.STRING(255), allowNull: true }
    },
    {
      tableName: 'appointments',
      timestamps: true
    }
  );

  return Appointment;
};
