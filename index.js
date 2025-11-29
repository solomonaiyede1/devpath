var express= require('express')
var { MongoClient } = require('mongodb')
var bodyParser= require('body-parser')
var session= require('express-session')

var app= express()

app.use(express.static('public'))
app.use(bodyParser.urlencoded({extended: true}))
app.use(session({
    secret: '12345678',
    saveUninitialized: false,
    resave: false,
    cookie: {maxAge: 60*60*1000} //1 hour= 60*60*1000
}))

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

const client= new MongoClient("mongodb://localhost:27017/")
client.connect()
const db= client.db("devpath")

app.get('/login', function(req, res){
    res.render("login")
})

app.post('/login', async function(req, res){
    req.session.email= req.body.email
    req.session.password= req.body.password

    const user= await db.collection("users").findOne({email: req.session.email, password: req.session.password})
    
    if(user){
        res.redirect('/dashboard')
    }else{
        res.redirect('/login')
    }

})


app.get('/dashboard', function(req, res){
    if(req.session.email){
        res.render('dashboard', {email: req.session.email})
    }else{
        res.redirect('/login')
    }
    
})

app.get('/profile', function(req, res){
    if(req.session.email){
        res.render('profile', {email: req.session.email})
    }else{
        res.redirect('/login')
    }
})

app.get('/logout', function(req, res){
    req.session.destroy()
    res.redirect('/login')
})
app.listen(5000, function(){
    console.log("Server running on Port 5000")
})