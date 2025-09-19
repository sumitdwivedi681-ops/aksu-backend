const express=require('express');
require('dotenv').config();

const connection =require('./config/db');
const UserModel=require('./models/user.model');


const app=express();
app.use(express.json());

const port=4000;

app.get('/',(req,res)=>{
    res.send('Hello World!');
});

 app.post('/register',(req,res)=>{
    const { name, email, age, gender, password } = req.body;

    const newData = new UserModel({ name, email, age, gender, password });
    newData.save();

    res.send({'message': 'Registration Successful'});
})

 app.post('/login',(req,res)=>{
    const { email, password } = req.body;

    UserModel.findOne({ email, password })
        .then(user => {
            if (user) {
                res.send({'message': 'Login Successful', user: user});
            } else {
                res.send({'message': 'Invalid credentials'});
            }
        })
        .catch(error => {
            console.error('Error occurred during login:', error);
            res.status(500).send({'message': 'Internal Server Error'});
        });
});

app.listen(port,async()=>{
    try {
        await connection;
        console.log('Connected to the database');
    } catch (error) {
        console.log('Database connection failed', error);
    }
    console.log(`Server is running on http://localhost:${port}`);
});