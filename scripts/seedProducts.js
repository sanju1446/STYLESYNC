/* eslint-disable @typescript-eslint/no-var-requires */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set (check .env.local).");
    process.exit(1);
  }

  await mongoose.connect(uri);

  const ProductSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
  const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

  // Import the ESM data file via dynamic import from within CommonJS.
  const { seedProducts } = await import("../lib/seedProductsData.js");

  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`Product collection already has ${count} items. Skipping seed.`);
    process.exit(0);
  }

  await Product.insertMany(seedProducts);
  console.log(`Seeded ${seedProducts.length} products.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
