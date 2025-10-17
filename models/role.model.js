const { DataTypes } = require('sequelize');

const roleModel = (db) => {
    return db.define('Role', {
        id: {
            type: DataTypes.UUID,     // ✅ Correct
            allowNull: false,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4
        },
        name: {
            type: DataTypes.STRING,   // ✅ Correct
            allowNull: false,
            unique: true
        },
        canLendBooks: {
            type: DataTypes.BOOLEAN,  // ✅ Correct
            defaultValue: false,
            allowNull: false
        },
        canManageBooks: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false
        },
        canManageStaff: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false
        },
        canManageUsers: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            allowNull: false
        },
    });
};

module.exports = { roleModel };
