const router = require('express').Router();
const c = require('../controllers/appointmentController');

// CRUD
router.post('/', c.create);
router.get('/', c.list);
router.get('/:id', c.getById);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

// özel senaryo endpoint
router.patch('/:id/cancel', c.cancel);

module.exports = router;
