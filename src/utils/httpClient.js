const axios = require("axios");
require("dotenv").config();

const httpClient = axios.create({
  timeout: process.env.TIMEOUT || 5000
});

// Interceptor de erro
httpClient.interceptors.response.use(
  response => response,
  error => {
    if (error.code === "ECONNABORTED") {
      throw new Error("Timeout na requisição externa");
    }
    throw new Error("Erro na API externa");
  }
);

module.exports = httpClient;