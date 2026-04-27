const router = require('express').Router();
const ctrl = require('../controllers/analytics.controller');
const auth = require('../middleware/auth.middleware');

router.get('/monthly', auth , ctrl.getMonthly);
router.get('/category', auth ,ctrl.getCategory);

module.exports = router;