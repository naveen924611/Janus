const route = require('express').Router();
const {getAllServices} = require("../controller/services.controller")

route.get('/services',getAllServices);

module.exports = route;