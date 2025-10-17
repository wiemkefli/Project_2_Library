const { findUserById } = require('../services/user.service');
const { createNewRole } = require('../services/role.service');

const setAdmin = async () => {
    const admin = await createNewRole({
        name: 'admin',
        canLendBooks: true,
        canManageBooks: true,
        canManageStaff: true,
        canManageUsers: true
    });
    const user = await findUserById("dbbb8bdc-1dc3-4b24-9e86-b17fcf02a586")
    user.roleId = admin.id;
    user.isStaff = true;
    await user.save();

    console.log(user);
}

setAdmin();