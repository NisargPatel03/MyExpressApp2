var express = require('express');
var router = express.Router();

//Import Model
const DemoProductModel = require('../models/DemoProduct')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/add-product', function(req, res, next){
  res.render('add-product')
})

router.post('/add-product-process', function(req, res, next){
  var productData = {
    pname: req.body.txt1,
    pdetail: req.body.txt2,
    pprice: req.body.txt3
  }

  //Assign Data to Model
  var mydata = DemoProductModel(productData)
  mydata.save()
  .then(()=> res.redirect("/display-product"))
  .catch((err)=> console.log(err))
})

router.get('/display-product', function(req, res, next){
  DemoProductModel.find()
  .then((mydata)=> {
    console.log(mydata)
    res.render('display-product', {mydata: mydata})
  })
  .catch((err)=> console.log(err))
})

router.get('/delete-product/:id', function(req, res, next){
  var myid = req.params.id

  DemoProductModel.findByIdAndDelete(myid)
  .then(()=> res.redirect('/display-product'))
  .catch((err)=> console.log(err))
})

router.get('/edit-product/:id', function(req, res, next){
  var myid = req.params.id

  DemoProductModel.findById(myid)
  .then((mydata)=> {
    res.render('edit-product', {mydata: mydata})
  })
  .catch((err)=> console.log(err))
})

router.post('/update-product-process/:id', function(req, res, next){
  var myid = req.params.id

  var updatedData = {
    pname: req.body.txt1,
    pdetail: req.body.txt2,
    pprice: req.body.txt3
  }

  DemoProductModel.findByIdAndUpdate(myid, updatedData)
  .then(() => {
    res.redirect('/display-product')
  })
  .catch((err)=> {
    console.log(err)
    res.send("Error in Updating Product")
  })
})

router.get('/fileupload', function(req, res, next){
  res.render('fileupload-form')
})

router.post('/fileupload', function(req, res, next){
  console.log(req.files.file123)
  var myfile = req.files.file123

  myfile.mv('public/uploads/'+myfile.name, function(err){
    res.send("Done")
  })
})

module.exports = router;
