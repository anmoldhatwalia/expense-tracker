const express = require('express');
const cors = require('cors');
const dotenv=require('dotenv');
const connectDB = require('./config/db')

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth',require('./routes/auth.routes'));
app.use('/api/transactions',require('./routes/transaction.routes'));
app.use('/api/analytics',require('./routes/transaction.routes'));
app.use('/api/analytics',require('./routes/analytics.routes'))


app.listen(process.env.PORT,()=>{console.log(`server is running http://localhost:${process.env.PORT}`)});