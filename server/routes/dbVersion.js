const express = require('express');
const router = express.Router();
const {pool} = require('../config/db');

router.get('/version',async(req,res)=>{
    try{
        const result= await pool.query('SELECT version()');

        res.status(200).json({
            sucess:true,
            message:'Pg connected',
            version : result.rows[0]
        })
        console.log(result.rows[0]);
    }
    catch(error){
        console.log(error);
    }
})

module.exports = router;