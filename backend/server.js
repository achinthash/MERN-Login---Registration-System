import express from 'express';
import dotenv, { config } from 'dotenv';
import mongoose from 'mongoose';
import authRouter from './routes/authRoutes.js';
import cors from 'cors';

dotenv.config();

const app = express();
const port = process.env.PORT;


//  Allow frontend origin
app.use(cors({
  origin: 'http://localhost:5173',  
  credentials: true
}));
 

app.use(express.json());
import path from 'path';
import { fileURLToPath } from 'url';

 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // serve image


// routes
app.use('/api/auth',authRouter)



// connect server and database 
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('MongoDB Connected');
    app.listen(port, ()=>{
        console.log(`server is running on ${port}`)
    });
}).catch((err)=>{
    console.log(err)
})
 