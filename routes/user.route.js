const userRouter = require('express').Router();

// Define routes for user-related operations
userRouter.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Get all users'
    });
});

module.exports = userRouter;