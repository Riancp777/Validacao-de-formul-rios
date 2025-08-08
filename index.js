var express = require("express");
var app = express();
var session = require("express-session");
var flash = require("express-flash");
var bodyParser = require("body-parser");
var cookieParser = require("cookie-parser");

app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: false}))

app.use(bodyParser.json())

app.use(cookieParser("jsaddsh"));
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 6000}
}))

app.use(flash());

app.get("/",(req,res) => {

    var emailError = req.flash("emailError");
    var pontosError = req.flash("pontosError");
    var nomeError = req.flash("nomeError");
    var email = req.flash("email");

    emailError = (emailError == undefined || emailError.length == 0) ? undefined : emailError;
    email = (email == undefined || email.length == 0) ? "" : email;

    res.render("index",{emailError,pontosError,nomeError,email: email});

})

app.post("/form",(req,res) => {
    var {email,nome, pontos} = req.body;

    var emailError;
    var pontosError;
    var nomeError;

    if(email == undefined || email == ""){
        emailError ="O e-mail não pode estar vazio";
    }

    if(pontos == undefined || pontos < 20){
        pontosError = "você não pode ter menos de 20 pontos";
    }

    if(nome == undefined || ""){
        nomeError = "O nome não pode estar vazio";
    }

    if(nome.length < 4){
        nomeError = "O nome é muito pequeno";
    }

    if(emailError != undefined || pontosError != undefined || nomeError != undefined){
        req.flash("emailError",emailError);
        req.flash("pontosError",pontosError);
        req.flash("nomeError",nomeError);
        
        res.redirect("email",email);
        res.redirect("/");
    }else{
        res.send("SHOW DE BOLA ESSE FORM!");
    }
});

app.listen(8080,(req, res) => {
    console.log("Sevidor rodando!")
});