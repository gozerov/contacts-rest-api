const express = require('express');
const controller = require('../controllers/contact.controller');

const router = express.Router();

router.get('/', controller.getAll);
router.post('/', controller.create);
router.delete('/', controller.removeAll);

router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
