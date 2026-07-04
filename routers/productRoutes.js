import express from "express";
import upload from "../middleware/multer.js";
import verifyUser from "../middleware/auth.js";

import {
  addProduct,
  getTshirts,
  getProductById,
  addToCart,
  getCart,
  updateCart,
  removeCart
} from "../controllers/productController.js";

import {
  addShirt,
  getShirtById,
  getShirts   //  ADD THIS
} from "../controllers/productShirtController.js";

import {
  addWomenProduct,
  getWomenProducts,
  getWomenProductById
} from "../controllers/womenController.js";

const router = express.Router();

router.post("/add-tshirt", upload.array("images", 6), addProduct);
router.post("/add-shirt", upload.array("images", 6), addShirt);
router.post(
  "/add-women",
  upload.array("images", 6),
  addWomenProduct
);

router.get("/tshirts", getTshirts);
router.get("/shirts", getShirts);
router.get("/kurtis", getWomenProducts);

router.get("/tshirt/:id", getProductById);
router.get("/shirt/:id", getShirtById);
router.get("/kurti/:id", getWomenProductById);

router.post("/add-cart", verifyUser, addToCart);
router.get("/cart", verifyUser, getCart);
router.post("/update-cart", verifyUser, updateCart);
router.post("/remove-cart", verifyUser, removeCart);

export default router;