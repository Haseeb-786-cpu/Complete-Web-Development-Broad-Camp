const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const port = 80;
// const name = any;

// EXPRESS SPECIFIC STUFF
app.use('/static', express.static('static')) // for serviving the static files
app.use(express.urlencoded())

// PUG SPECIFIC STUFF
app.set('view engine', 'pug') // set the template engine as a pug
app.set('views', path.join(__dirname, 'views')) //set the views directory

//ENDPOINTS
app.get('/', (req, res) => {
    const con = "This is the best content on the internet so far so use it wisely"
    const params = { 'title': 'pubg is the best game', "content": con }
    res.status(200).render('index.pug', params);
});

app.post('/', (req, re) => {
    name = req.body.name
    age = req.body.age
    gender = req.body.gender
    adress = req.body.adress
    more = req.body.more
let outputToWrite = `The name of the client is ${name}, ${age}years old, ${gender}, residing at ${adress}.More about him/her:${more}`
    fs.writeFileSync('output.txt', outputToWrite)
    const params = { 'massege': 'Your form has been submitted successfully' }
    res.status(200).render('index.pug', params);

})


//START THE SERVER
app.listen(port, () => {
    console.log(`The Application started successfully on port ${port}`);
});