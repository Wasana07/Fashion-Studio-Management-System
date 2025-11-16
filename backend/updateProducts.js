// updateProducts.js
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
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('Database connection error:', err.message);
    process.exit(1);
  }
};

// Helper function to calculate total stock from colors and sizes
const calculateTotalStock = (colors) => {
  if (!colors || !Array.isArray(colors)) return 0;
  let total = 0;
  colors.forEach(color => {
    if (color.sizes && Array.isArray(color.sizes)) {
      color.sizes.forEach(size => {
        total += size.quantity || 0;
      });
    } else if (color.quantity) {
      total += color.quantity; // For jewelry
    }
  });
  return total;
};

// Product updates with realistic data
const productUpdates = [
  // Leather Jacket
  {
    _id: '68a9737de6689d6b3a170b10',
    name: 'Leather Jacket',
    description: 'Stylish black leather jacket',
    unitPrice: 3500.00,
    discount: 30,
    imageUrl: 'https://m.media-amazon.com/images/I/61U9u2uagXL._UY350_.jpg',
    category: 'outfit',
    colors: [
      {
        name: 'Black',
        sizes: [
          { label: 'S', quantity: 3 },
          { label: 'M', quantity: 4 },
          { label: 'L', quantity: 3 },
        ]
      },
      {
        name: 'Brown',
        sizes: [
          { label: 'S', quantity: 2 },
          { label: 'M', quantity: 3 },
          { label: 'L', quantity: 2 },
        ]
      }
    ]
  },
  // Denim Jacket
  {
    _id: '68a97ecd5cdaf29e7f8f4711',
    name: 'Denim Jacket',
    description: 'Classic blue denim jacket with button closure.',
    unitPrice: 3000.00,
    discount: 15,
    imageUrl: 'https://www.originaldenimjeans.com/uploaded-files/category/images/thumbs/Jean-Jackets-For-Women-thumbs-400X400.jpg',
    category: 'outfit',
    colors: [
      {
        name: 'Blue',
        sizes: [
          { label: 'S', quantity: 5 },
          { label: 'M', quantity: 7 },
          { label: 'L', quantity: 5 },
        ]
      },
      {
        name: 'Black',
        sizes: [
          { label: 'S', quantity: 4 },
          { label: 'M', quantity: 6 },
          { label: 'L', quantity: 4 },
        ]
      }
    ]
  },
  // Gold Hoop Earrings
  {
    _id: '68a9eb7468f857d30aee0c32',
    name: 'Gold Hoop Earrings',
    description: 'Elegant 14k gold hoop earrings for daily wear or special occasions.',
    unitPrice: 50000.00,
    discount: 10,
    imageUrl: 'https://kinclimg2.bluestone.com/f_webp,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BISP0427H21-POSTER-37380.jpg',
    category: 'jewelry',
    colors: [
      { name: 'orange', quantity: 25 },
      { name: 'red', quantity: 15 },
      { name: 'yellow', quantity: 10 }
    ]
  },
  // Silver Pendant Necklace
  {
    _id: '68a9ed3168f857d30aee0c4d',
    name: 'Silver Pendant Necklace',
    description: 'Stylish silver pendant necklace with a minimalist design.',
    unitPrice: 30000.00,
    discount: 15,
    imageUrl: 'https://crudo-leather.com/wp-content/uploads/2025/01/CN_Necklace_Ma03-600x600.jpg',
    category: 'jewelry',
    colors: [
      { name: 'gray', quantity: 40 },
      { name: 'white', quantity: 20 }
    ]
  },
  // Diamond Stud Earrings
  {
    _id: '68a9f1a4aef4558ba5872ee0',
    name: 'Diamond Stud Earrings',
    description: 'Sparkling diamond stud earrings set in white gold.',
    unitPrice: 90000.00,
    discount: 20,
    imageUrl: 'https://karatcart.com/cdn/shop/files/partnerimages_2F85e30a01_33027736_1.jpg?v=1726052239',
    category: 'jewelry',
    colors: [
      { name: 'white', quantity: 10 },
      { name: 'blue', quantity: 5 }
    ]
  },
  // Rose Gold Ring
  {
    _id: '68a9f24faef4558ba5872eea',
    name: 'Rose Gold Ring',
    description: 'Minimalist rose gold ring with a sleek polished finish.',
    unitPrice: 50000.00,
    discount: 10,
    imageUrl: 'https://images-cdn.ubuy.co.in/66b0c144d5b1314a6567db95-women-s-18-k-rose-gold-micro-inlaid.jpg',
    category: 'jewelry',
    colors: [
      { name: 'Gold', quantity: 30 },
      { name: 'Yellow ', quantity: 20 }
    ]
  },
  // Evening Gown
  {
    _id: '68a9f2e9aef4558ba5872ef4',
    name: 'Evening Gown',
    description: 'Elegant evening gown suitable for formal events.',
    unitPrice: 2500.00,
    discount: 20,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0144/7018/5017/products/cinderella-divine-cd0177-metallic-lace-appliqued-glitter-tulle-gown-prom-dresses-xxs-mauve-28830223335507_540x.jpg?v=1756148285',
    category: 'outfit',
    colors: [
      {
        name: 'Black',
        sizes: [
          { label: 'S', quantity: 2 },
          { label: 'M', quantity: 3 },
          { label: 'L', quantity: 2 },
          { label: 'XL', quantity: 1 }
        ]
      },
      {
        name: 'Blue',
        sizes: [
          { label: 'S', quantity: 1 },
          { label: 'M', quantity: 2 },
          { label: 'L', quantity: 1 }
        ]
      }
    ]
  },
  // Silk Blouse - Updated colors
  {
    _id: '68a9f3a0aef4558ba5872efe',
    name: 'Silk Blouse',
    description: 'Luxurious silk blouse with a delicate pattern.',
    unitPrice: 1200.00,
    discount: 15,
    imageUrl: 'https://image.dhgate.com/webp/m/0x0/f3/albu/jc/j/25/f8426757-92c8-458d-9fa2-3ac5f1b1d42b.jpg',
    category: 'outfit',
    colors: [
      {
        name: 'blue',
        sizes: [
          { label: 'S', quantity: 5 },
          { label: 'M', quantity: 5 },
          { label: 'L', quantity: 3 }
        ]
      },
      {
        name: 'Green',
        sizes: [
          { label: 'S', quantity: 3 },
          { label: 'M', quantity: 4 },
          { label: 'L', quantity: 2 }
        ]
      }
    ]
  },
  // Pearl Necklace
  {
    _id: '68a9f3f0aef4558ba5872f08',
    name: 'Pearl Necklace',
    description: 'Elegant freshwater pearl necklace with sterling silver clasp.',
    unitPrice: 45000.00,
    discount: 10,
    imageUrl: 'https://i.ebayimg.com/images/g/GZgAAOSwdL5d2hZL/s-l1200.jpg',
    category: 'jewelry',
    colors: [
      { name: 'White', quantity: 22 },
      { name: 'Red', quantity: 15 }
    ]
  }
];

// Update products in the database
const updateProducts = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product1.deleteMany({});
    console.log('✅ Cleared existing products');
    
    // Insert/Update products
    for (const productData of productUpdates) {
      // Calculate total stock
      const totalStock = calculateTotalStock(productData.colors);
      
      // Create product with calculated stock
      const product = new Product1({
        ...productData,
        stock: totalStock,
        price: parseFloat((productData.unitPrice * (1 - productData.discount / 100)).toFixed(2))
      });
      
      // Save to database
      await product.save();
      console.log(`✅ Added: ${product.name} (Stock: ${totalStock})`);
    }
    
    console.log('\n✨ All products updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

// Run the update
updateProducts();
