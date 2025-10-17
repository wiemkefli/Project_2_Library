const asyncHandler = require('express-async-handler');
const {createNewUser,findManyUsers, findUserByIdAndDelete,findUserByIdAndUpdate} = require('../services/user.service');

const signUpHandler = asyncHandler(async (req, res) => {
  const { username, password, email } = req.body;
  if (!(username && password && email))throw new Error("Bad request, username, password and email are required");
  const user = await createNewUser({ username, password, email });
  res.status(201).json(user);
})

const getCurrentUserHandler = asyncHandler(async (req, res) => {
    res.json(req.user);
}); 

const logoutUserHandler = asyncHandler(async (req, res) => {
    req.logout((err) => {
        if (err) throw new Error("Error logging out");
        res.sendStatus(200);
    });
});

const updateUserHandler = asyncHandler(async (req,res) => {
    // Implementation for updating a user
    const { password, username, email} = req.body;
    const user = await findUserByIdAndUpdate(req.user.id, {password, username, email});
    res.json(user);
});

module.exports = { signUpHandler, getCurrentUserHandler , logoutUserHandler,updateUserHandler};