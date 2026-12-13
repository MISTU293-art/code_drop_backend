import dootenv from 'dotenv';
dootenv.config({
    path:"./.env"
});
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDb from './config/db.config.js';
import messageRouter from './routes/message.route.js';
const app=express();
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(morgan('dev'));
app.use(cors({origin:"*"}))
connectDb();
app.get('/health',(req,res)=>{
    return res.status(200).json({
        message:"Health Is 100%"
    })
})

app.use('/api/v1',messageRouter);

export default app;