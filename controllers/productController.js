import productService from "../services/productService.js";

const addProduct = async (req, res) => {
  try {
    const result = await productService.addProduct(req.body);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const searchProduct = async (req, res) => {
  try {
    const { productName, barcode } = req.query;
    const result = await productService.searchProduct(productName, barcode);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const manageStock = async (req, res) => {
  try {
    const { productId, increment } = req.body;
    const result = await productService.manageStock(productId, increment);
    res.status(result.status).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { addProduct, searchProduct, manageStock };
