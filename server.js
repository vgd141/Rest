const express = require('express'),
    app = express(),
    port = process.env.PORT || 3000;
    mongoose = require('mongoose'),
    Task = require('./api/models/todoListModels'), 
    bodyParser = require('body-parser');


mongoose.set('strictQuery', true);
mongoose.connect('mongodb://localhost:27017/todoListDB');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const routes = require('./api/routes/todoListRoutes');
routes(app);

app.listen(port)
console.log('Todo list RESTful API server started on: ' + port);