const {User,Role} = require('../models');

const createNewUser = (body) => {
    return User.create({...body});
}

const findManyUsers = (searchparam) => {
    return User.findAll({where: {...searchparam}});
}   

const findUserById = async (id) => {
    const user= await User.findByPk(id,{ include: [Role] });

    if(!user) throw new Error('User not found');
    return user;
}       

const findOneUser = (searchparam) => {
    return User.findOne({where: {...searchparam}});
}   

const findUserByIdAndUpdate =  async (id,body)=> {
    const user = await findUserById(id);
    for (const key of Object.keys(body)) {  
        user[key] = body[key] ?? user[key];
    }
await user.save();
return user;
}       


const findUserByIdAndDelete = async (id) => {
    const user = await findUserById(id);
    
    await user.destroy();
    return user;
}   


module.exports = {createNewUser, findManyUsers, findUserById, findOneUser, findUserByIdAndUpdate, findUserByIdAndDelete};