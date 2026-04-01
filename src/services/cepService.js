const httpClient = require("../utils/httpClient");

exports.getCepData = async (cep) => {
  try {
    const response = await httpClient.get(`/${cep}/json`, {
      baseURL: process.env.CEP_API_URL
    });
    if (response.data.erro) {
      throw new Error("CEP não encontrado");
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};