// migrateProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product1 from "./src/models/Product1.js"; // your Product1 model

dotenv.config();

const migrateProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");

    // Fetch all old products
    const oldProducts = await mongoose.connection.collection("products").find().toArray();
    console.log(`Found ${oldProducts.length} products to migrate.`);

    for (const prod of oldProducts) {
      // If the product already exists in products1, update it; else, create new
      const existingProduct = await Product1.findById(prod._id);

      if (existingProduct) {
        // Update existing product
        existingProduct.name = prod.name;
        existingProduct.description = prod.description;
        existingProduct.unitPrice = prod.unitPrice;
        existingProduct.discount = prod.discount || 0;
        existingProduct.price = prod.price || prod.unitPrice;
        existingProduct.imageUrl = prod.imageUrl;
        existingProduct.category = prod.category;
        existingProduct.stock = prod.stock;
        existingProduct.colors = prod.colors;
        existingProduct.createdAt = prod.createdAt;
        existingProduct.updatedAt = prod.updatedAt;

        await existingProduct.save();
        console.log(`🔄 Updated: ${prod.name}`);
      } else {
        // Create new product
        const newProduct = new Product1({
          _id: prod._id,
          name: prod.name,
          description: prod.description,
          unitPrice: prod.unitPrice,
          discount: prod.discount || 0,
          price: prod.price || prod.unitPrice,
          imageUrl: prod.imageUrl,
          category: prod.category,
          stock: prod.stock,
          colors: prod.colors,
          createdAt: prod.createdAt,
          updatedAt: prod.updatedAt
        });

        await newProduct.save();
        console.log(`✅ Migrated: ${prod.name}`);
      }
    }

    console.log("✅ All products migrated and updated successfully!");
    mongoose.disconnect();
  } catch (err) {
    console.error("Migration error:", err);
    mongoose.disconnect();
  }
};

migrateProducts();
