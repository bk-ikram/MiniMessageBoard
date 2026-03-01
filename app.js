const express = require('express')
const app = express()
const path = require('node:path')

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

const assetsPath = path.join(__dirname,"public");
app.use(express.static(assetsPath));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get('/',(req,res) => {
    res.render("index",{messages: messages});
})

app.get('/new',(req,res) => {
    res.render("new",{});
})

app.post('/new',(req,res) => {
    const user = req.body.user;
    const text = req.body.text;
    const added = new Date();
    messages.push({text,user,added})
    res.redirect("/");
})

app.get('/message/:id',(req,res) => {
    const id = Number(req.params.id);
    const message = messages[id];
    res.render("message",{message: message});
})



app.listen(PORT,(error) => {
    if(error)
        throw error;
    console.log(`Currently listening at port ${PORT}`);
})