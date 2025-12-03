const express = require('express');
const router = express.Router();
const qrController = require('../controllers/qrController');

// GET route handled by controller
router.get('/', qrController.showForm);

// POST route handled by controller
router.post('/qr', qrController.generateQr);

module.exports = router;
