const express       = require('express');
const router        = express.Router();
const registryCheck = require('../middleware/registryCheck');
const ctrl          = require('../controllers/genericController');

router.get   ('/:tableName',     registryCheck, ctrl.getAll);
router.get   ('/:tableName/:id', registryCheck, ctrl.getOne);
router.post  ('/:tableName',     registryCheck, ctrl.create);
router.put   ('/:tableName/:id', registryCheck, ctrl.update);
router.delete('/:tableName/:id', registryCheck, ctrl.remove);

module.exports = router;