const express = require("express");
const cepRoutes = require("./src/routes/cepRoutes");

const app = express();

app.use(express.json());
app.use("/cep", cepRoutes);

module.exports = app;