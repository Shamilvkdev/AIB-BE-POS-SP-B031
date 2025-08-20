import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('Product', {
  pkProductId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  productName: { type: DataTypes.STRING, allowNull: false },
  barcode: { type: DataTypes.STRING, unique: true, allowNull: false },
  category: { type: DataTypes.STRING },
  MRP: { type: DataTypes.FLOAT, allowNull: false },
  sellingPrice: { type: DataTypes.FLOAT, allowNull: false },
  tax: { type: DataTypes.FLOAT, allowNull: false },
  stockQuantity: { type: DataTypes.INTEGER, defaultValue: 0 },
});

export default Product;
