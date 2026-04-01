const cepService = require("../services/cepService");

exports.getCep = async (req, res) => {
  const { cep } = req.params;

  if (!cep || cep.length !== 8) {
    return res.status(400).json({ error: "CEP inválido" });
  }

  try {
    const data = await cepService.getCepData(cep);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};