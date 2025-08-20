import Product from "../models/productModel.js";
import { Op } from "sequelize";

const productService = {
  addProduct: async (data) => {
    try {
      const product = await Product.create(data);
      return {
        status: 201,
        success: true,
        message: "Product Added succesfully.",
        data: product,
      };
    } catch (err) {
      return {
        status: 400,
        success: false,
        message: "Product did not add. Please Try again",
        data: { error: err.message },
      };
    }
  },

  searchProduct: async (productName, barcode) => {
    try {
      const query = {};
      if (productName) {
        query.productName = { [Op.iLike]: `%${productName}%` };
      }
      if (barcode) query.barcode = barcode;

      const products = await Product.findAll({
        where: query,
        order: [['pkProductId', 'ASC']], // or 'DESC' for descending order
      });

      if (!products.length) {
        return {
          status: 404,
          success: false,
          message: "No matching product found.",
          data: [],
        };
      }

      return {
        status: 200,
        success: true,
        message: "Product fetched succesfully.",
        data: products,
      };
    } catch (err) {
      return {
        status: 400,
        success: true,
        message: "Not Found.",
        data: { error: err.message },
      };
    }
  },

  manageStock: async (productId, increment) => {
    try {
      const product = await Product.findByPk(productId);
      if (!product)
        return {
          status: 404,
          success: true,
          message: "Product not found",
          data: {},
        };
      product.stockQuantity += increment;
      await product.save();
      return {
        status: 200,
        success: true,
        message: "Stock updated succesfully.",
        data: product,
      };
    } catch (err) {
      return {
        status: 400,
        success: true,
        message: "Could not update. Please try again.",
        data: { error: err.message },
      };
    }
  },
};

export default productService;
