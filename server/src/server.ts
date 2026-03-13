import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import router from './router/router'; 

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

 app.use('/api', router); 

app.get('/', (req, res) => {
    res.send('Server is working!');
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});