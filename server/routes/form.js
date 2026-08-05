const express = require('express');
const router = express.Router();
const {pool}= require('../config/db');
const path = require('path');
require('dotenv').config();

router.get('/form',(req,res)=>{
    res.sendFile(path.join(__dirname,'../public/form.html'));
});

router.post('/submit',async(req,res)=>{
    try{
        const {name , age} = req.body;
        await pool.query('INSERT INTO users (name , age) VALUES ($1,$2)',[name,age]);
        res.send('data saved to database');
    }
    catch(error){
        console.log(error);
    }
})

router.get('/viewUsers' , async(req,res)=>{
    try{
        const result = await pool.query('SELECT * FROM users;');
        res.status(200).json({
            sucess : true,
            message : 'Data received',
            results : result.rows[0]
        })
    }
    catch(error){
        console.log(error);
    }
})

module.exports = router;