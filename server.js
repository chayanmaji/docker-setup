const Joi = require('joi');
Joi.objectId = require('joi-objectid')(Joi);

const express = require('express');
const bodyParser = require('body-parser');

const logger = require('./middleware/logger');
const app = express();
require("./startup/logging")();
require('./startup/route')(app);
require('./startup/db')();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));





const port = 5050;
app.listen(port, () => console.log(`Listening on port ${port}...`));