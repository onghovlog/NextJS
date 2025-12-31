const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    sale: { type: Number, required: false },
    sold: { type: Number, required: false },
    view: { type: Number, required: false },
    description: { type: String },
    idcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: false },
    quantity: { type: Number, default: 0 },
    img: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
