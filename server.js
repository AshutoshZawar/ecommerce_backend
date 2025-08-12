const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Sample test data for E-commerce products
let products = [
  {
    id: 1,
    name: "Premium Cotton T-Shirt",
    description: "High-quality cotton t-shirt with comfortable fit and breathable fabric",
    price: 29.99,
    category: "Apparel",
    stock: 150,
    brand: "ComfortWear",
    color: "Navy Blue",
    size: "M",
    rating: 4.5,
    numReviews: 23,
    image: "https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=T-Shirt",
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    name: "Wireless Bluetooth Headphones",
    description: "Noise-cancelling wireless headphones with 20-hour battery life",
    price: 199.99,
    category: "Electronics",
    stock: 45,
    brand: "AudioTech",
    color: "Black",
    rating: 4.7,
    numReviews: 89,
    image: "https://via.placeholder.com/400x400/333333/FFFFFF?text=Headphones",
    createdAt: "2024-01-20T14:15:00Z"
  },
  {
    id: 3,
    name: "Denim Skinny Jeans",
    description: "Classic blue denim jeans with modern skinny fit and premium quality",
    price: 89.99,
    category: "Apparel",
    stock: 80,
    brand: "DenimStyle",
    color: "Blue",
    size: "32x32",
    rating: 4.3,
    numReviews: 45,
    image: "https://via.placeholder.com/400x400/4169E1/FFFFFF?text=Jeans",
    createdAt: "2024-01-18T09:45:00Z"
  },
  {
    id: 4,
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracker with heart rate monitor, GPS, and waterproof design",
    price: 299.99,
    category: "Electronics",
    stock: 25,
    brand: "FitTech",
    color: "Silver",
    rating: 4.6,
    numReviews: 67,
    image: "https://via.placeholder.com/400x400/C0C0C0/000000?text=Smart+Watch",
    createdAt: "2024-01-22T16:20:00Z"
  },
  {
    id: 5,
    name: "Leather Crossbody Bag",
    description: "Genuine leather crossbody bag with adjustable strap and multiple compartments",
    price: 149.99,
    category: "Accessories",
    stock: 30,
    brand: "LeatherCraft",
    color: "Brown",
    rating: 4.8,
    numReviews: 34,
    image: "https://via.placeholder.com/400x400/8B4513/FFFFFF?text=Leather+Bag",
    createdAt: "2024-01-25T11:10:00Z"
  },
  {
    id: 6,
    name: "Running Sneakers",
    description: "Lightweight running shoes with advanced cushioning and breathable mesh",
    price: 129.99,
    category: "Apparel",
    stock: 60,
    brand: "RunFast",
    color: "White/Red",
    size: "10",
    rating: 4.4,
    numReviews: 78,
    image: "https://via.placeholder.com/400x400/FF6B6B/FFFFFF?text=Sneakers",
    createdAt: "2024-01-28T13:30:00Z"
  },
  {
    id: 7,
    name: "Portable Power Bank",
    description: "10000mAh portable charger with fast charging and multiple USB ports",
    price: 49.99,
    category: "Electronics",
    stock: 120,
    brand: "PowerPlus",
    color: "Black",
    rating: 4.2,
    numReviews: 156,
    image: "https://via.placeholder.com/400x400/2C3E50/FFFFFF?text=Power+Bank",
    createdAt: "2024-01-30T08:45:00Z"
  },
  {
    id: 8,
    name: "Wool Winter Jacket",
    description: "Warm wool jacket perfect for cold weather with water-resistant coating",
    price: 199.99,
    category: "Apparel",
    stock: 35,
    brand: "WarmWear",
    color: "Charcoal Gray",
    size: "L",
    rating: 4.6,
    numReviews: 29,
    image: "https://via.placeholder.com/400x400/36454F/FFFFFF?text=Winter+Jacket",
    createdAt: "2024-02-01T12:00:00Z"
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours",
    price: 34.99,
    category: "Accessories",
    stock: 95,
    brand: "HydroLife",
    color: "Silver",
    rating: 4.5,
    numReviews: 112,
    image: "https://via.placeholder.com/400x400/95A5A6/FFFFFF?text=Water+Bottle",
    createdAt: "2024-02-03T15:20:00Z"
  },
  {
    id: 10,
    name: "Gaming Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches and programmable keys",
    price: 159.99,
    category: "Electronics",
    stock: 40,
    brand: "GameTech",
    color: "Black",
    rating: 4.7,
    numReviews: 203,
    image: "https://via.placeholder.com/400x400/E74C3C/FFFFFF?text=Gaming+Keyboard",
    createdAt: "2024-02-05T11:30:00Z"
  }
];

// Helper function to validate product data
const validateProduct = (product) => {
  const requiredFields = ['name', 'description', 'price', 'category', 'stock'];
  
  for (let field of requiredFields) {
    if (!product[field]) {
      return { valid: false, message: `${field} is required` };
    }
  }
  
  if (typeof product.price !== 'number' || product.price <= 0) {
    return { valid: false, message: 'Price must be a positive number' };
  }
  
  if (typeof product.stock !== 'number' || product.stock < 0) {
    return { valid: false, message: 'Stock must be a non-negative number' };
  }
  
  return { valid: true };
};

// API Routes

// 1. GET /products - Get all products with optional filtering
app.get('/products', (req, res) => {
  try {
    let filteredProducts = [...products];
    
    // Filter by category if provided
    if (req.query.category) {
      filteredProducts = filteredProducts.filter(
        product => product.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }
    
    // Filter by price range
    if (req.query.minPrice) {
      filteredProducts = filteredProducts.filter(
        product => product.price >= parseFloat(req.query.minPrice)
      );
    }
    
    if (req.query.maxPrice) {
      filteredProducts = filteredProducts.filter(
        product => product.price <= parseFloat(req.query.maxPrice)
      );
    }
    
    // Search by name or description
    if (req.query.search) {
      const searchTerm = req.query.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        product => 
          product.name.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm)
      );
    }
    
    // Filter by brand
    if (req.query.brand) {
      filteredProducts = filteredProducts.filter(
        product => product.brand.toLowerCase() === req.query.brand.toLowerCase()
      );
    }
    
    // Sort by price
    if (req.query.sortBy === 'price') {
      const order = req.query.order === 'desc' ? -1 : 1;
      filteredProducts.sort((a, b) => (a.price - b.price) * order);
    }
    
    // Sort by rating
    if (req.query.sortBy === 'rating') {
      const order = req.query.order === 'desc' ? -1 : 1;
      filteredProducts.sort((a, b) => (a.rating - b.rating) * order);
    }
    
    // Sort by name
    if (req.query.sortBy === 'name') {
      const order = req.query.order === 'desc' ? -1 : 1;
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name) * order);
    }
    
    res.json({
      success: true,
      count: filteredProducts.length,
      total: products.length,
      products: filteredProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// 2. GET /products/:id - Get single product by ID
app.get('/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }
    
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`
      });
    }
    
    res.json({
      success: true,
      product: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// 3. POST /products - Create new product
app.post('/products', (req, res) => {
  try {
    const productData = req.body;
    
    // Convert price and stock to numbers
    if (productData.price) productData.price = parseFloat(productData.price);
    if (productData.stock) productData.stock = parseInt(productData.stock);
    
    // Validate product data
    const validation = validateProduct(productData);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message
      });
    }
    
    // Create new product
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      category: productData.category,
      stock: productData.stock,
      brand: productData.brand || 'Unknown',
      color: productData.color || 'N/A',
      size: productData.size || 'N/A',
      rating: productData.rating || 0,
      numReviews: productData.numReviews || 0,
      image: productData.image || `https://via.placeholder.com/400x400/CCCCCC/000000?text=${encodeURIComponent(productData.name)}`,
      createdAt: new Date().toISOString()
    };
    
    products.push(newProduct);
    
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: newProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// Additional helpful routes for e commerce website

// GET /categories - Get all unique categories
app.get('/categories', (req, res) => {
  try {
    const categories = [...new Set(products.map(p => p.category))];
    res.json({
      success: true,
      count: categories.length,
      categories: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// GET /brands - Get all unique brands
app.get('/brands', (req, res) => {
  try {
    const brands = [...new Set(products.map(p => p.brand))];
    res.json({
      success: true,
      count: brands.length,
      brands: brands
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// GET /stats - Get API statistics
app.get('/stats', (req, res) => {
  try {
    const categories = [...new Set(products.map(p => p.category))];
    const brands = [...new Set(products.map(p => p.brand))];
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const averagePrice = products.reduce((sum, p) => sum + p.price, 0) / products.length;
    
    res.json({
      success: true,
      stats: {
        totalProducts: products.length,
        totalCategories: categories.length,
        totalBrands: brands.length,
        totalInventoryValue: Math.round(totalValue * 100) / 100,
        averagePrice: Math.round(averagePrice * 100) / 100,
        averageRating: Math.round((products.reduce((sum, p) => sum + p.rating, 0) / products.length) * 100) / 100
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'E-commerce Product API is running!',
    version: '1.0.0',
    endpoints: {
      'GET /': 'API health check',
      'GET /products': 'Get all products (supports filtering)',
      'GET /products/:id': 'Get product by ID',
      'POST /products': 'Create new product',
      'GET /categories': 'Get all categories',
      'GET /brands': 'Get all brands',
      'GET /stats': 'Get API statistics'
    },
    filters: {
      'category': 'Filter by category (?category=Apparel)',
      'minPrice': 'Minimum price (?minPrice=50)',
      'maxPrice': 'Maximum price (?maxPrice=200)',
      'search': 'Search in name/description (?search=shirt)',
      'brand': 'Filter by brand (?brand=Nike)',
      'sortBy': 'Sort by price/rating/name (?sortBy=price&order=desc)'
    }
  });
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.url} not found`,
    availableRoutes: [
      'GET /',
      'GET /products',
      'GET /products/:id',
      'POST /products',
      'GET /categories',
      'GET /brands',
      'GET /stats'
    ]
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`E-commerce Product API Server running on port ${PORT}`);
  console.log(`Local access: http://localhost:${PORT}`);
  console.log(`Products endpoint: http://localhost:${PORT}/products`);
  console.log(`Categories endpoint: http://localhost:${PORT}/categories`);
  console.log(`Stats endpoint: http://localhost:${PORT}/stats`);
  console.log(`Total products loaded: ${products.length}`);
});

module.exports = app;