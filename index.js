import express from "express";
import sequelize from "./config/database.js";
import productRoutes from "./routes/productRoutes.js";
import salesRoutes from "./routes/salesRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/sales", salesRoutes, customerRoutes);

const PORT = process.env.PORT || 5005;

sequelize
  .sync({ alter: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(console.error);
