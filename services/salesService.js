import Sales from "../models/salesModel.js";
import SalesItem from "../models/salesItemModel.js";
import Product from "../models/productModel.js";

const salesService = {
  createInvoice: async (data) => {
    try {
      data.invoiceId = "INV-" + Date.now();

      let subtotal = 0;

      for (const item of data.products) {
        const product = await Product.findByPk(item.fkProductId);
        if (!product) {
          return {
            status: 404,
            success: false,
            message: `Product ID ${item.fkProductId} not found.`,
            data: {},
          };
        }
        if (product.stockQuantity < item.quantity) {
          return {
            status: 400,
            success: false,
            message: `Insufficient stock for product ID ${item.fkProductId}.`,
            data: {},
          };
        }
        subtotal += item.quantity * item.rate + (item.tax || 0);        
        product.stockQuantity -= item.quantity;
        await product.save();
      }

      const gstValue = subtotal * 0.05; // 5% GST
      data.subTotal = subtotal; // subTotal = quantity x rate + (tax)
      data.GST = gstValue; // GST = subtotal x 0.05
      data.grandTotal = 
        subtotal + gstValue - (data.discount || 0) + (data.adjustment || 0); // grandTotal = subtotal + GST − discounts + adjustments

      const sale = await Sales.create(data);

      for (const item of data.products) {
        await SalesItem.create({
          fkSalesId: sale.pkSalesId,
          fkProductId: item.fkProductId,
          quantity: item.quantity,
          rate: item.rate,
          tax: item.tax,

        });
      }

      return {
        status: 201,
        success: true,
        message: "Invoice generated succesfully.",
        data: sale,
      };
    } catch (err) {
      return {
        status: 400,
        success: true,
        message: "Could not generate Invoice.",
        data: { error: err.message },
      };
    }
  },
};

export default salesService;
