const AppointmentService = require('../services/appointmentService');
const { Appointment } = require('../models');

const service = new AppointmentService(Appointment);

const appointmentController = {
  create: async (req, res, next) => {
    try {
      const created = await service.create(req.body);
      res.status(201).json(created);
    } catch (e) {
      next(e);
    }
  },

  list: async (req, res, next) => {
    try {
      const list = await service.list();
      res.json(list);
    } catch (e) {
      next(e);
    }
  },

  getById: async (req, res, next) => {
    try {
      const item = await service.getById(req.params.id);
      res.json(item);
    } catch (e) {
      next(e);
    }
  },

  update: async (req, res, next) => {
    try {
      const updated = await service.update(req.params.id, req.body);
      res.json(updated);
    } catch (e) {
      next(e);
    }
  },

  cancel: async (req, res, next) => {
    try {
      const cancelled = await service.cancel(req.params.id);
      res.json(cancelled);
    } catch (e) {
      next(e);
    }
  },

  remove: async (req, res, next) => {
    try {
      const result = await service.remove(req.params.id);
      res.json(result);
    } catch (e) {
      next(e);
    }
  }
};

module.exports = appointmentController;
