// console.log("Hello Wor//ld");
const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pseudo selectors and more desgning</title>
    <style>
.container{
    border: 2px solid #0c0b0c;
    background-color: rgb(222 225 194);
    padding: 34px;
    margin: 34px auto;
    width: 666px;
    border-radius: 30px;

}
a{
    text-decoration: none;
    color: black;
}
a:hover{
color: rgb(255, 255, 255);
}
a:visited{
background-color: yellow;
}
a:active{
    background-color: darkblue;
}

.btn{
    font-family: Georgia, 'Times New Roman', Times, serif;
    font-weight: bold;
    background-color: rgb(255, 255, 255);
    padding: 6px;
    border: none;
    cursor: pointer;
    font-size: 13px;
    border-radius: 4px;
}
.btn:hover{
color: blanchedalmond;
background-color: aquamarine;
border: 2px solid black;
}
    </style>
</head>
<body>
    <div class="container" id="cont">
        <h3>This is my heading</h3>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias voluptate, quisquam ipsum saepe aliquid delectus debitis iusto tempore optio vero quia modi et sed ullam, doloribus voluptas natus nihil excepturi magni laboriosam harum id.</p>
        <a href="https://google.com" class="btn">read more</a>
        <button class="btn">contact us</button>
    </div>
</body>
</html>`);
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
