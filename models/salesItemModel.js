import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Sales from './salesModel.js';
import Product from './productModel.js';

const SalesItem = sequelize.define('SalesItem', {
  pkSalesItemId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fkSalesId: {
    type: DataTypes.INTEGER,
    references: { model: Sales, key: 'pkSalesId' }
  },
  fkProductId: {
    type: DataTypes.INTEGER,
    references: { model: Product, key: 'pkProductId' }
  },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  rate: { type: DataTypes.FLOAT, allowNull: false },
  tax: { type: DataTypes.FLOAT, allowNull: false }
});

export default SalesItem;
