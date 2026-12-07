const mongoose = require("mongoose");
const fs = require("fs");

const dbUri = "mongodb+srv://crsongirkar2_db_user:cZoQZ8rYLI1rTK3b@cluster0.cdgplp0.mongodb.net/bloom?retryWrites=true&w=majority&appName=Cluster0";

const productSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  category: String,
  image: String,
  description: String,
  stock: Number
});

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

async function checkProducts() {
  await mongoose.connect(dbUri);
  const products = await Product.find({});
  fs.writeFileSync("products_prod_db.json", JSON.stringify(products, null, 2));
  console.log("Wrote products_prod_db.json");
  mongoose.connection.close();
}

checkProducts().catch(console.error);
