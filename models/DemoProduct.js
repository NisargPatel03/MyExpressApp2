var mongoose = require('mongoose')

//Schema
var DemoProductSchema = mongoose.Schema({
    pname: String,
    pdetail: String,
    pprice: Number
})

//Model
var DemoProductModel = mongoose.model('DemoProduct', DemoProductSchema)

module.exports = DemoProductModel