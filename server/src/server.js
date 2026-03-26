import express from 'express';
import dotenv from 'dotenv';

import indexRoute from './routes/index.js';
import { errorHandler } from './utils/errorHandler.js';

dotenv.config();

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});
app.use(express.json());

app.use("/", indexRoute);

app.use((err, req, res, next) => errorHandler(err, req, res, next));


app.listen(3000, () => {
    console.log('Server is running on port 3000');
})