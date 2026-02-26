const cors = require('cors');
const express = require('express');
const userRouter = require('./routes/user.route');


// Create an instance of the Express application
const app = express();

// Middleware to parse JSON request bodies
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import and use user routes
app.use('/api/v1/users', userRouter);


// client side error handling middleware
app.use((req, res, next)=>{
    res.status(404).json({
        success: false,
        status_code: 404,
        message: 'Resource not found'
    })
    next();
})

// server side error handling middleware
app.use((err, req, res, next)=>{
    console.error(err.stack);
    res.status(500).json({
        success: false, 
        status_code: 500,
        message: 'Internal Server Error'
    })
    next();
});

// Export the app instance for use in server.js
module.exports = app;