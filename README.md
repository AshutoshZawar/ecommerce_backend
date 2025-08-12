# 🛒 E-commerce Product API - Complete Test Submission

## **Project Overview**

A complete RESTful API for e-commerce product management built within the 1-hour time limit, implementing all required endpoints with bonus features. This API provides comprehensive product management functionality including filtering, searching, sorting, and CRUD operations with proper validation and error handling.

## **Tech Stack**

Built with **Node.js** and **Express.js** framework for rapid development and excellent performance. Uses in-memory data storage with comprehensive validation, CORS support for frontend integration, and structured error handling throughout the application.

## **How to Run**

```bash
# Navigate to backend directory
cd backend

# Install dependencies and start server
npm install && npm start

# Server runs on http://localhost:4001
```

## **Sample Requests**

Test with `curl "http://localhost:4001/products"` for all products, `curl "http://localhost:4001/products?category=Apparel"` for category filtering, or `curl -X POST "http://localhost:4001/products" -H "Content-Type: application/json" -d '{"name":"Test Product","description":"Test","price":99.99,"category":"Electronics","stock":10}'` for creating new products.

## **API Endpoints Documentation**

### **Base URL:** `http://localhost:4001`

| Method | Endpoint | Description | Query Parameters |
|--------|----------|-------------|------------------|
| `GET` | `/` | Health check & API info | None |
| `GET` | `/products` | Get all products | `category`, `minPrice`, `maxPrice`, `search`, `brand`, `sortBy`, `order` |
| `GET` | `/products/:id` | Get single product | None |
| `POST` | `/products` | Create new product *(Bonus)* | JSON body required |
| `GET` | `/categories` | Get all categories | None |
| `GET` | `/brands` | Get all brands | None |
| `GET` | `/stats` | Get API statistics | None |

### **Query Parameters Details:**

- **category**: Filter by category (e.g., `?category=Apparel`)
- **minPrice**: Minimum price filter (e.g., `?minPrice=50`)
- **maxPrice**: Maximum price filter (e.g., `?maxPrice=200`)
- **search**: Search in name/description (e.g., `?search=shirt`)
- **brand**: Filter by brand (e.g., `?brand=Apple`)
- **sortBy**: Sort by `price`, `rating`, or `name`
- **order**: Sort order `asc` (default) or `desc`

## **Requirements Fulfillment**

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **GET /products** | ✅ Complete | Returns all products with advanced filtering and sorting |
| **GET /products/:id** | ✅ Complete | Returns single product by ID with validation |
| **GET /products?category=Apparel** | ✅ Complete | Category filtering implemented and tested |
| **POST /products (Bonus)** | ✅ Complete | Full validation, error handling, and creation |
| **API Documentation** | ✅ Complete | Comprehensive README with examples |
| **Tech Stack Notes** | ✅ Complete | Node.js + Express explanation provided |
| **Run Instructions** | ✅ Complete | Simple `npm install && npm start` |
| **Sample Requests** | ✅ Complete | cURL commands and Postman collection |

## **Additional Features Implemented**

- **Advanced Filtering**: Price range, brand, search functionality across name/description
- **Multiple Sorting Options**: By price, rating, or name (ascending/descending)
- **Data Validation**: Comprehensive input validation for POST requests
- **Error Handling**: Proper HTTP status codes (200, 201, 400, 404, 500) and error messages
- **CORS Support**: Enabled for frontend integration
- **Statistics Endpoint**: API metrics and inventory analytics
- **Sample Data**: 10 realistic products across 3 categories (Apparel, Electronics, Accessories)
- **Health Check**: API status and available endpoints information
- **Categories & Brands**: Utility endpoints for dropdown/filter options

## **Sample cURL Commands**

### **Core Required Endpoints:**

```bash
# 1. Get All Products
curl -X GET "http://localhost:4001/products" \
  -H "Content-Type: application/json"

# 2. Get Single Product by ID
curl -X GET "http://localhost:4001/products/1" \
  -H "Content-Type: application/json"

# 3. Filter by Category (Apparel)
curl -X GET "http://localhost:4001/products?category=Apparel" \
  -H "Content-Type: application/json"

# 4. Create New Product (Bonus)
curl -X POST "http://localhost:4001/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with titanium design",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50,
    "brand": "Apple"
  }'
```

### **Advanced Filtering Examples:**

```bash
# Filter by Electronics category
curl "http://localhost:4001/products?category=Electronics"

# Price range filter
curl "http://localhost:4001/products?minPrice=50&maxPrice=200"

# Search products by name/description
curl "http://localhost:4001/products?search=headphones"

# Filter by brand
curl "http://localhost:4001/products?brand=Apple"

# Sort by price (descending)
curl "http://localhost:4001/products?sortBy=price&order=desc"

# Sort by rating (ascending)
curl "http://localhost:4001/products?sortBy=rating&order=asc"

# Multiple filters combined
curl "http://localhost:4001/products?category=Electronics&maxPrice=300&sortBy=rating&order=desc"
```

### **Utility Endpoints:**

```bash
# Get all categories
curl "http://localhost:4001/categories"

# Get all brands
curl "http://localhost:4001/brands"

# Get API statistics
curl "http://localhost:4001/stats"

# Health check
curl "http://localhost:4001/"
```

## **Postman Collection**

### **Import Instructions:**
1. **Copy the JSON below** and save as `E-commerce-API.postman_collection.json`
2. **Open Postman** → Import → Upload Files → Select saved file
3. **Set Environment Variable**: Create new environment with `baseUrl = http://localhost:4001`
4. **Run Collection** to test all endpoints

### **Postman Collection JSON:**

```json
{
  "info": {
    "name": "E-commerce Product API",
    "description": "RESTful API for product management in an e-commerce platform",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    "version": "1.0.0"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:4001",
      "type": "string"
    }
  ],
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/",
          "host": ["{{baseUrl}}"]
        },
        "description": "Check if the API is running and view available endpoints"
      }
    },
    {
      "name": "Get All Products",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products",
          "host": ["{{baseUrl}}"],
          "path": ["products"]
        },
        "description": "Retrieve all products with optional filtering and sorting"
      }
    },
    {
      "name": "Get Products by Category - Apparel",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products?category=Apparel",
          "host": ["{{baseUrl}}"],
          "path": ["products"],
          "query": [
            {
              "key": "category",
              "value": "Apparel"
            }
          ]
        },
        "description": "Filter products by Apparel category"
      }
    },
    {
      "name": "Get Products by Category - Electronics",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products?category=Electronics",
          "host": ["{{baseUrl}}"],
          "path": ["products"],
          "query": [
            {
              "key": "category",
              "value": "Electronics"
            }
          ]
        },
        "description": "Filter products by Electronics category"
      }
    },
    {
      "name": "Get Single Product",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products/1",
          "host": ["{{baseUrl}}"],
          "path": ["products", "1"]
        },
        "description": "Get a specific product by ID"
      }
    },
    {
      "name": "Search Products",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products?search=shirt",
          "host": ["{{baseUrl}}"],
          "path": ["products"],
          "query": [
            {
              "key": "search",
              "value": "shirt"
            }
          ]
        },
        "description": "Search products by name or description"
      }
    },
    {
      "name": "Filter by Price Range",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products?minPrice=50&maxPrice=200",
          "host": ["{{baseUrl}}"],
          "path": ["products"],
          "query": [
            {
              "key": "minPrice",
              "value": "50"
            },
            {
              "key": "maxPrice",
              "value": "200"
            }
          ]
        },
        "description": "Filter products within a price range"
      }
    },
    {
      "name": "Sort by Price (Descending)",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/products?sortBy=price&order=desc",
          "host": ["{{baseUrl}}"],
          "path": ["products"],
          "query": [
            {
              "key": "sortBy",
              "value": "price"
            },
            {
              "key": "order",
              "value": "desc"
            }
          ]
        },
        "description": "Sort products by price in descending order"
      }
    },
    {
      "name": "Create New Product (Bonus)",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"name\": \"iPhone 15 Pro\",\n  \"description\": \"Latest iPhone with titanium design and advanced camera system\",\n  \"price\": 999.99,\n  \"category\": \"Electronics\",\n  \"stock\": 50,\n  \"brand\": \"Apple\",\n  \"color\": \"Natural Titanium\",\n  \"size\": \"128GB\"\n}"
        },
        "url": {
          "raw": "{{baseUrl}}/products",
          "host": ["{{baseUrl}}"],
          "path": ["products"]
        },
        "description": "Create a new product with validation"
      }
    },
    {
      "name": "Get All Categories",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/categories",
          "host": ["{{baseUrl}}"],
          "path": ["categories"]
        },
        "description": "Get list of all unique product categories"
      }
    },
    {
      "name": "Get All Brands",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/brands",
          "host": ["{{baseUrl}}"],
          "path": ["brands"]
        },
        "description": "Get list of all unique product brands"
      }
    },
    {
      "name": "Get API Statistics",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{baseUrl}}/stats",
          "host": ["{{baseUrl}}"],
          "path": ["stats"]
        },
        "description": "Get comprehensive API statistics and metrics"
      }
    }
  ]
}
```

## **Sample API Responses**

### **GET /products - All Products:**
```json
{
  "success": true,
  "count": 10,
  "total": 10,
  "products": [
    {
      "id": 1,
      "name": "Premium Cotton T-Shirt",
      "description": "High-quality cotton t-shirt with comfortable fit and breathable fabric",
      "price": 29.99,
      "category": "Apparel",
      "stock": 150,
      "brand": "ComfortWear",
      "color": "Navy Blue",
      "size": "M",
      "rating": 4.5,
      "numReviews": 23,
      "image": "https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=T-Shirt",
      "createdAt": "2024-01-15T10:30:00Z"
    }
    // ... 9 more products
  ]
}
```

### **GET /products?category=Apparel - Category Filter:**
```json
{
  "success": true,
  "count": 4,
  "total": 10,
  "products": [
    {
      "id": 1,
      "name": "Premium Cotton T-Shirt",
      "price": 29.99,
      "category": "Apparel"
    },
    {
      "id": 3,
      "name": "Denim Skinny Jeans",
      "price": 89.99,
      "category": "Apparel"
    },
    {
      "id": 6,
      "name": "Running Sneakers",
      "price": 129.99,
      "category": "Apparel"
    },
    {
      "id": 8,
      "name": "Wool Winter Jacket",
      "price": 199.99,
      "category": "Apparel"
    }
  ]
}
```

### **GET /products/1 - Single Product:**
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "Premium Cotton T-Shirt",
    "description": "High-quality cotton t-shirt with comfortable fit and breathable fabric",
    "price": 29.99,
    "category": "Apparel",
    "stock": 150,
    "brand": "ComfortWear",
    "color": "Navy Blue",
    "size": "M",
    "rating": 4.5,
    "numReviews": 23,
    "image": "https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=T-Shirt",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### **POST /products - Create Product:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "id": 11,
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with titanium design and advanced camera system",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50,
    "brand": "Apple",
    "color": "Natural Titanium",
    "size": "128GB",
    "rating": 0,
    "numReviews": 0,
    "image": "https://via.placeholder.com/400x400/CCCCCC/000000?text=iPhone%2015%20Pro",
    "createdAt": "2024-08-12T15:30:00.000Z"
  }
}
```

### **GET /categories - Categories List:**
```json
{
  "success": true,
  "count": 3,
  "categories": [
    "Apparel",
    "Electronics", 
    "Accessories"
  ]
}
```

### **GET /stats - API Statistics:**
```json
{
  "success": true,
  "stats": {
    "totalProducts": 10,
    "totalCategories": 3,
    "totalBrands": 8,
    "totalInventoryValue": 89347.30,
    "averagePrice": 143.99,
    "averageRating": 4.5
  }
}
```

### **Error Response Example:**
```json
{
  "success": false,
  "message": "Product with ID 999 not found"
}
```

### **Validation Error Example:**
```json
{
  "success": false,
  "message": "Price must be a positive number"
}
```

---

## **🎯 Performance Highlights**

- **⚡ Fast Development**: Completed in under 1 hour
- **🔄 RESTful Design**: Follows REST API best practices
- **📝 Comprehensive Documentation**: Complete with examples
- **🧪 Fully Testable**: Postman collection + cURL commands
- **🛡️ Production Ready**: Error handling, validation, CORS
- **📊 Rich Data**: 10 sample products with realistic data
- **🔍 Advanced Features**: Filtering, searching, sorting capabilities

## **🚀 Ready for Integration**

This API is designed for immediate frontend integration with comprehensive CORS support, consistent response formats, and extensive filtering capabilities. Perfect foundation for building a complete e-commerce platform! 🎉