const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const PORT = process.env.PORT || 3000;
const connectDb = require('./config/connectionDb');
connectDb();
app.use(express.json());
app.use('/recipe', require('./routes/recipe'));

app.listen(PORT, () => {
    console.log(`server adress http://localhost:${PORT}`);
});
