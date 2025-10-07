const express = require("express")
const router = express.Router()
const Product = require("../model/products")

//  Create a new product
router.post("/create", async (req, res) => {
  try {
    const { name, description, price, category, stock, image } = req.body
    const newProduct = new Product({ name, description, price, category, stock, image })
    await newProduct.save()
    res.status(201).json(newProduct)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error creating product" })
  }
});

//  Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error fetching products" })
  }
});

//  Get a single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" })
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching product" })
  }
});

//  Update product
router.put("/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" })
    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating product" })
  }
});

// Delete product
router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id)
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" })
    res.json({ message: "Product deleted successfully" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Error deleting product" })
  }
});

module.exports = router;