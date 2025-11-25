var express= require('express')
var { MongoClient } = require('mongodb')
var bodyParser= require('body-parser')

var app= express()

app.use(express.static('public'))
app.use(bodyParser.urlencoded({extended: true}))

app.set('view engine', 'ejs')
app.set('views', './views')

app.get('/', function(req, res){
    res.render('index')
})

app.get('/about', function(req, res){
    res.render('about')
})

app.get('/contact', function(req, res){
    res.render('contact')
})

app.get('/trainings', function(req, res){
    res.render('trainings')
})

app.get('/services', function(req, res){
    res.render('services')
})

app.get('/career', function(req, res){
    res.render('career')
})

app.get('/register', function(req, res){
    res.render("register")
})

app.post('/register', function(req, res){
    var full_name= req.body.full_name
    var phone_number= req.body.phone_number
    var email= req.body.email
    var password= req.body.password

    const client= new MongoClient("mongodb://localhost:27017/")
    client.connect()
    console.log("connection successful")

    const db= client.db("devpath")
    db.collection("users").insertOne({name: full_name, phone: phone_number, email: email, password: password})
    res.redirect('/login')


})

// app.get('/test', function(req, res){
//     var url= "mongodb://localhost:27017/"
//     var client= new MongoClient(url)
//     client.connect()
//     res.send("1 item inserted successfully")
//     var db= client.db('school')
//    db.collection('class').insertOne({name: "Nnnenna", age: 14})
//     console.log("1 item inserted")
// })

app.get('/login', function(req, res){
    res.render("login")
})


app.listen(5000, function(){
    console.log("Server running on Port 5000")
})