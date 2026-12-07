const mongoose = require("mongoose");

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
  console.log("Checking products...");
  for (const p of products) {
    if (p.image && p.image.includes("unsplash.com")) {
      console.log(`Product with Unsplash image: ID=${p.id}, Name="${p.name}", Image="${p.image}"`);
    }
  }
  mongoose.connection.close();
}

checkProducts().catch(console.error);
