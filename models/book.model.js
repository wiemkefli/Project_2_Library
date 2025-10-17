
const {DataTypes} = require('sequelize');

/**
 * @openapi
 * components:
 *   schemas:
 *     CreateBookDto:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           default: Book Title
 *         author:
 *           type: string
 *           default: Author Name
 *       required:
 *        - title
 *        - author
 * 
 *     UpdateBookDto:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           default: Book Title
 *         author:
 *           type: string
 *           default: Author Name
 *       required: 
 * 
 *     Bookdto:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         title:   
 *           type: string
 *         author:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date
 *         updatedAt:
 *           type: string
 *           format: date
 * 
 */

const bookModel = (db) => {
    return db.define('Book', {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            allowNull: false,
            defaultValue: DataTypes.UUIDV4
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },      
        author: {
            type: DataTypes.STRING,
            allowNull: false    
            },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
    
        });
        
    }
    
    module.exports = { bookModel };