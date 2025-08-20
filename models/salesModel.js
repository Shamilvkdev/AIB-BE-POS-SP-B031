import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Customer from './customerModel.js';

const Sales = sequelize.define('Sales', {
  pkSalesId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  invoiceId: { type: DataTypes.STRING, unique: true },
  fkCustomerId: {
    type: DataTypes.INTEGER,
    references: { model: Customer, key: 'pkCustomerId' }
  },
  subTotal: { type: DataTypes.FLOAT },
  discount: { type: DataTypes.FLOAT, defaultValue: 0 },
  adjustment: { type: DataTypes.FLOAT, defaultValue: 0 },
  GST: { type: DataTypes.FLOAT, defaultValue: 0.05 },
  grandTotal: { type: DataTypes.FLOAT },
});

export default Sales;
