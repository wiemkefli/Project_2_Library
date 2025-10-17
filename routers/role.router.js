const {Router} = require('express');
const {isAuthenticated,isStaff,hasPermission} = require('../middleware/access-control.middleware');
const {newRoleHandler, updateRoleHandler, deleteRoleHandler, findAllRolesHandler} = require('../controllers/role.controller');

const router = Router();

router.use(isAuthenticated);
router.use(isStaff);
router.use(hasPermission('canManageStaff'));

router.route('/')
    .get(findAllRolesHandler)
    .post(newRoleHandler);

router.route('/:id')
    .patch(updateRoleHandler)
    .delete(deleteRoleHandler);


module.exports = router;


