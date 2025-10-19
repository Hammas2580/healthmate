const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const uploadRoutes = require('./routes/upload');
const aiRoutes = require('./routes/ai');
const vitalsRoutes = require('./routes/vitals');


dotenv.config();
connectDB();


const app = express();
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/vitals', vitalsRoutes);


app.get('/', (req, res) => res.send('HealthMate Backend Running'));


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));