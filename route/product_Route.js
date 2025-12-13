import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
} from "../controller/productCtrller.js"

const productRouter = express.Router();

productRouter.post("/createProduct", createProduct);
productRouter.get("/getAllProducts", getAllProducts);
productRouter.get("/getProduct/:id", getProductById);
productRouter.put('./update/:id', updateProduct);
productRouter.delete('./delete/:id', deleteProduct);

export default productRouter;
