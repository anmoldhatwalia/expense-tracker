const router = require('express').Router();
const ctrl = require('../controllers/transaction.controller');
const auth = require('../middleware/auth.middleware')

router.get('/', auth, ctrl.getTransaction);
router.post('/', auth, ctrl.createTransaction);
router.delete('/:id', auth, ctrl.deleteTransaction);

module.exports = router;