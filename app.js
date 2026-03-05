const express = require('express')
const app = express()
const path = require('node:path')
const db = require('./db/db.js');

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

const assetsPath = path.join(__dirname,"public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get('/',async(req,res) => {
    const messages = await db.getAllMessages()
    console.log(messages);
    res.render("index",{messages: messages});
})

app.get('/new',(req,res) => {
    res.render("new",{});
})

app.post('/new',async(req,res) => {
    const user = req.body.user;
    const text = req.body.text;
    await db.addNewMessage(text,user);
    res.redirect("/");
})

app.get('/message/:id',async(req,res) => {
    const id = Number(req.params.id);
    const message = await db.getMessageById(id);
    res.render("message",{message: message});
})



app.listen(PORT,(error) => {
    if(error)
        throw error;
    console.log(`Currently listening at port ${PORT}`);
})