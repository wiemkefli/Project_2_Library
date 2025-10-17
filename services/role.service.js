const {Role} = require('../models');

const createNewRole = (body) => {
    return Role.create({...body});
}

const findManyRoles = (searchparam) => {
    return Role.findAll({where: {...searchparam}});
}   

const findRoleById = async (id) => {
    const role = await Role.findByPk(id);

    if(!role) throw new Error('Role not found');
    return role;
}       

const findOneRole = (searchparam) => {
    return Role.findOne({where: {...searchparam}});
}   

const findRoleByIdAndUpdate =  async (id,body)=> {
    const role = await findRoleById(id);
    
    for (const key of Object.keys(body)) {  
        role[key] = body[key] ?? role[key];
    }
await role.save();
return role;
}       


const findRoleByIdAndDelete = async (id) => {
    const role = await findRoleById(id);
    
    await role.destroy();
    return role;
}   


module.exports = {createNewRole, findManyRoles, findRoleById, findOneRole, findRoleByIdAndUpdate, findRoleByIdAndDelete};