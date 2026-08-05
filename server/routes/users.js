var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/cookie' , (req , res)=>{
  res.cookie('name' , 'Gaurav');
  res.send("done cookie got saved");
})

module.exports = router;
