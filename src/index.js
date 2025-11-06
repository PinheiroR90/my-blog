const express = require('express');
const path = require("node:path");
const router = require('./routes');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3007;

//app.set(express.urlencoded({extended: true}));

app.set('view engine','ejs');
app.set('views', path.join(__dirname,'views'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.static('public'))

app.use(router)

app.listen(PORT,()=>console.log(`server running hhtp://localhost:${PORT}`))