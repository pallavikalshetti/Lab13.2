const dotenv = require('dotenv');
const express = require('express');
const bookRoutes = require('./routes/bookRoutes');
const connectDB = require('./db/connection');
 
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use('/api/books', bookRoutes);

const port = process.env.port || 3001;
app.listen(port, ()=> console.log(`Server running on port ${port}`));