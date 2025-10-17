
const expressAsyncHandler = require("express-async-handler");

const isAuthenticated = expressAsyncHandler(async (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    } else {
        res.status(401).json({ message: "Unauthorized" });
    }   


});


const isStaff = (req, res, next) => {
    if (req.user.isStaff )return next();
    res.status(403);
    throw new Error("Forbidden");
}

const hasPermission = (permission) => {
    return (req, res, next) => {
        if (req.user.Role[permission]) return next();
        res.status(403);
        throw new Error("Forbidden");
    }
}


module.exports = {isAuthenticated, isStaff, hasPermission};