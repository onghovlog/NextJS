const Product = require("../models/product.model");

// Lấy tất cả products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("idcategory", "name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Thêm product mới
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, idcategory, sale, sold,quantity, view, img } = req.body;
    const product = new Product({ name, price, description, idcategory, sale, sold,quantity, view, img });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Xóa product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
