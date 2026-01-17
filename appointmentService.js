const { Op } = require('sequelize');

class AppointmentService {
  constructor(AppointmentModel) {
    this.Appointment = AppointmentModel;
  }

  // İş Kuralı 1: Geçmiş tarihli randevu oluşturulamaz
  // İş Kuralı 2: Aynı saat için ikinci randevu oluşturulamaz (double booking)
  async create(payload) {
    const { appointmentAt } = payload;

    const date = new Date(appointmentAt);
    if (Number.isNaN(date.getTime())) {
      const err = new Error('appointmentAt geçerli bir tarih olmalı');
      err.status = 400;
      throw err;
    }

    if (date.getTime() < Date.now()) {
      const err = new Error('Geçmiş tarihli randevu oluşturulamaz');
      err.status = 400;
      throw err;
    }

    const conflict = await this.Appointment.findOne({
      where: {
        appointmentAt: date,
        status: { [Op.ne]: 'cancelled' } // iptal değilse çakışma say
      }
    });

    if (conflict) {
      const err = new Error('Bu tarih/saat dolu. Aynı saate ikinci randevu alınamaz.');
      err.status = 409;
      throw err;
    }

    return this.Appointment.create({
      ...payload,
      appointmentAt: date
    });
  }

  async list() {
    return this.Appointment.findAll({
      order: [['appointmentAt', 'ASC']]
    });
  }

  async getById(id) {
    const appt = await this.Appointment.findByPk(id);
    if (!appt) {
      const err = new Error('Randevu bulunamadı');
      err.status = 404;
      throw err;
    }
    return appt;
  }

  async update(id, payload) {
    const appt = await this.getById(id);

    // geçmişe güncelleme yapılmasın (basit ek kural)
    if (payload.appointmentAt) {
      const date = new Date(payload.appointmentAt);
      if (Number.isNaN(date.getTime())) {
        const err = new Error('appointmentAt geçerli bir tarih olmalı');
        err.status = 400;
        throw err;
      }
      if (date.getTime() < Date.now()) {
        const err = new Error('Randevu zamanı geçmişe güncellenemez');
        err.status = 400;
        throw err;
      }

      // çakışma kontrolü (kendisi hariç)
      const { Op } = require('sequelize');
      const conflict = await this.Appointment.findOne({
        where: {
          id: { [Op.ne]: appt.id },
          appointmentAt: date,
          status: { [Op.ne]: 'cancelled' }
        }
      });
      if (conflict) {
        const err = new Error('Bu tarih/saat dolu. Güncelleme yapılamaz.');
        err.status = 409;
        throw err;
      }

      payload.appointmentAt = date;
    }

    await appt.update(payload);
    return appt;
  }

  async cancel(id) {
    const appt = await this.getById(id);
    if (appt.status === 'cancelled') return appt;
    await appt.update({ status: 'cancelled' });
    return appt;
  }

  // İş Kuralı 3: İptal edilmiş randevu silinemez
  async remove(id) {
    const appt = await this.getById(id);

    if (appt.status === 'cancelled') {
      const err = new Error('İptal edilmiş randevu silinemez');
      err.status = 400;
      throw err;
    }

    await appt.destroy();
    return { message: 'Randevu silindi' };
  }
}

module.exports = AppointmentService;
