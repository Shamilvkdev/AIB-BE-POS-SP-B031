import salesService from "../services/salesService.js";

const createInvoice = async (req, res) => {
  try {
    const result = await salesService.createInvoice(req.body);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { createInvoice };
