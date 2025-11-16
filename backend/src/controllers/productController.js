import Product1 from "../models/Product1.js";

// GET all products
export async function getAllProducts(req, res) {
  try {
    const products = await Product1.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    console.error("error in getAllProducts controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// GET single product by ID
export async function getProductById(req, res) {
  try {
    const product = await Product1.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    console.error("error in getProductById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// CREATE new product
export async function createProduct(req, res) {
  try {
    const product = new Product1(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("error in createProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// UPDATE product
export async function updateProduct(req, res) {
  try {
    const updatedProduct = await Product1.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("error in updateProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// DELETE product
export async function deleteProduct(req, res) {
  try {
    const deletedProduct = await Product1.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("error in deleteProduct controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
