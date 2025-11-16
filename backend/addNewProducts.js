// addNewProducts.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product1 from './src/models/Product1.js';

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected...');
  } catch (err) {
    console.error('❌ Database connection error:', err.message);
    process.exit(1);
  }
};

// Helper function to calculate stock
const calculateTotalStock = (colors) => {
  if (!colors || !Array.isArray(colors)) return 0;
  let total = 0;
  colors.forEach(color => {
    if (color.sizes && Array.isArray(color.sizes)) {
      color.sizes.forEach(size => {
        total += size.quantity || 0;
      });
    } else if (color.quantity) {
      total += color.quantity;
    }
  });
  return total;
};

// 🎯 10 NEW products only
const newProducts = [
  {
    name: 'Casual T-Shirt',
    description: 'Comfortable cotton t-shirt for daily wear.',
    unitPrice: 800,
    discount: 10,
    imageUrl: 'https://allyfashion.com/cdn/shop/products/graphic-t-longline-black-unisex-t-shirt-short-sleeve-oversized-crew-neck-32966841336001.jpg?v=1665329951',
    category: 'outfit',
    colors: [
      { name: 'White', sizes: [{ label: 'S', quantity: 5 }, { label: 'M', quantity: 6 }] },
      { name: 'Black', sizes: [{ label: 'S', quantity: 4 }, { label: 'M', quantity: 5 }] }
    ]
  },
  {
    name: 'Summer Dress',
    description: 'Lightweight floral dress perfect for summer.',
    unitPrice: 2200,
    discount: 20,
    imageUrl: 'https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/2025/JUNE/6/SaXNCcnH_3c820a9a62c742b0bba972e6c411aa79.jpg',
    category: 'outfit',
    colors: [
      { name: 'Yellow', sizes: [{ label: 'S', quantity: 3 }, { label: 'M', quantity: 5 }, { label: 'L', quantity: 2 }] }
    ]
  },
  {
    name: 'Wool Sweater',
    description: 'Cozy wool sweater for cold days.',
    unitPrice: 1800,
    discount: 15,
    imageUrl: 'https://s.alicdn.com/@sc04/kf/A904f7ed6ecd74136a79d2eb166bb3751h/Female-Autumn-Knitwear-Sweater-Winter-Fashion-Knitted-Women-Pullover-Sweaters.jpg_300x300.jpg',
    category: 'outfit',
    colors: [
      { name: 'Gray', sizes: [{ label: 'M', quantity: 4 }, { label: 'L', quantity: 3 }] }
    ]
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight sneakers for running and casual wear.',
    unitPrice: 5500,
    discount: 25,
    imageUrl: 'https://contents.mediadecathlon.com/p2393966/k$66443ea9e17521b08413ee882f1453c8/jogflow-100-1-women-s-running-shoes-black-kalenji-8733480.jpg?f=1920x0&format=auto',
    category: 'outfit',
    colors: [
      { name: 'Black', sizes: [{ label: '42', quantity: 3 }, { label: '43', quantity: 2 }] },
      { name: 'White', sizes: [{ label: '41', quantity: 2 }, { label: '42', quantity: 2 }] }
    ]
  },
  {
    name: 'Formal Shirt',
    description: 'Classic button-down shirt for office wear.',
    unitPrice: 2500,
    discount: 20,
    imageUrl: 'https://www.hancockfashion.com/cdn/shop/files/16139RblueS_3_1800x1800.jpg',
    category: 'outfit',
    colors: [
      { name: 'Blue', sizes: [{ label: 'M', quantity: 5 }, { label: 'L', quantity: 4 }] },
      { name: 'White', sizes: [{ label: 'M', quantity: 3 }, { label: 'L', quantity: 2 }] }
    ]
  },
  {
    name: 'Platinum Bracelet',
    description: 'Stylish platinum bracelet with modern design.',
    unitPrice: 120000,
    discount: 12,
    imageUrl: 'https://www.jiomart.com/images/product/original/rvwxzeiymo/mahi-platinum-blue-rhodium-alloy-crystal-bracelet-women-product-images-rvwxzeiymo-0-202210271944.jpg',
    category: 'jewelry',
    colors: [{ name: 'Gray', quantity: 12 }]
  },
  {
    name: 'Ruby Necklace',
    description: 'Elegant necklace featuring a stunning ruby stone.',
    unitPrice: 85000,
    discount: 18,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQk7jF-bIMcFhEEU08Z0k5RAcpLARr6ezRIA&s',
    category: 'jewelry',
    colors: [{ name: 'Red', quantity: 8 }]
  },
  {
    name: 'Emerald Earrings',
    description: 'Beautiful emerald stud earrings for special occasions.',
    unitPrice: 60000,
    discount: 15,
    imageUrl: 'https://innovatostore.com/cdn/shop/products/product-image-844028298.jpg?v=1571735824',
    category: 'jewelry',
    colors: [{ name: 'Green', quantity: 10 }]
  },
  {
    name: 'Sapphire Ring',
    description: 'Sapphire gemstone ring set in sterling silver.',
    unitPrice: 75000,
    discount: 20,
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQExK7vQWfYMNztazwzaLlUoPsaQaZJ0Ieyiw&s',
    category: 'jewelry',
    colors: [{ name: 'Blue', quantity: 7 }]
  },
  {
    name: 'Diamond Bracelet',
    description: 'Luxury bracelet with embedded diamonds.',
    unitPrice: 150000,
    discount: 10,
    imageUrl: 'https://ion.bluenile.com/sets/Jewelry/Photoshoot/Bluenile/Orbitvu/FineJewelry/753691I700W14L/753691I700W14L_SKU_1_800X800.jpg',
    category: 'jewelry',
    colors: [{ name: 'White', quantity: 5 }]
  }
];

// Insert products
const addProducts = async () => {
  try {
    await connectDB();

    const productsToInsert = newProducts.map(product => ({
      ...product,
      stock: calculateTotalStock(product.colors),
      price: parseFloat((product.unitPrice * (1 - product.discount / 100)).toFixed(2))
    }));

    await Product1.insertMany(productsToInsert);
    console.log('\n✨ 10 new products inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

addProducts();
