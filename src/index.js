require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();

//DB Connection
connectDB();

//middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true, 
        status: 200,
        message: 'endPointHub API is running',
        timestamp: new Date().toISOString()
        
    });
});

//404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

//global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`endPointHub is running on port ${PORT}`);
    console.log(`Environment ${process.env.NODE_ENV}`);
})


