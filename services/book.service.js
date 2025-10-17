const {Book} = require('../models');

const createNewBook = (body) => {
    return Book.create({...body});
}

const findManyBooks = (searchparam) => {
    return Book.findAll({where: {...searchparam}});
}   

const findBookById = async (id) => {
    const book= await Book.findByPk(id,{include: ['User'] });

    if(!book) throw new Error('Book not found');
    return book;
}       

const findOneBooks = (searchparam) => {
    return Book.findOne({where: {...searchparam}});
}   

const findBookByIdAndUpdate =  async (id,body)=> {
    const book = await findBookById(id);
    
    for (const key of Object.keys(body)) {  
        book[key] = body[key] ?? book[key];
    }
await book.save();
return book;
}       


const findBookByIdAndDelete = async (id) => {
    const book = await findBookById(id);
    
    await book.destroy();
    return book;
}   


module.exports = {createNewBook, findManyBooks, findBookById, findOneBooks, findBookByIdAndUpdate, findBookByIdAndDelete};