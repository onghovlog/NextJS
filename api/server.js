const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// app.use("/api/categories", require("./routes/category.routes"));
// app.use("/api/products", require("./routes/product.routes"));

const categoryRoutes = require("./routes/category.routes");
const productRoutes = require("./routes/product.routes");
const homeRoutes = require("./routes/home.routes");

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/home", homeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
