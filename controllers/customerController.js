import customerService from "../services/customerService.js";

const addCustomer = async (req, res) => {
  try {
    const result = await customerService.addCustomer(req.body);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { addCustomer };
