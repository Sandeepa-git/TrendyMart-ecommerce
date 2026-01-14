const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// In-memory mock database (replace with database file or SQLite later)
let siteContent = {
    heroTitle: "Style Meets Intelligence",
    heroSubtitle: "Experience the future of fashion. AI-curated looks and precise size recommendations tailored just for you.",
    heroButton: "Explore New",
    aiBannerTitle: "AI Size Recommendation",
    aiBannerText: "Stop guessing. Our AI technology analyzes your body metrics to find the perfect fit for every brand.",
    aiButton: "Find My Fit",
    footerText: "The future of e-commerce."
};

// ... existing products ...
let products = [
    {
        id: '1',
        name: 'Premium Cotton Tee',
        price: 2500,
        category: 'Men',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
        variants: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'White', 'Navy'],
        isNew: true
    },
    {
        id: '2',
        name: 'Floral Summer Dress',
        price: 4500,
        category: 'Women',
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
        variants: ['S', 'M', 'L'],
        colors: ['Red', 'Blue'],
        onSale: true,
        salePrice: 3500
    },
    {
        id: '3',
        name: 'Classic Leather Watch',
        price: 12000,
        category: 'Watches',
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
        variants: ['Standard'],
        colors: ['Brown', 'Black'],
    },
    {
        id: '4',
        name: 'Aviator Sunglasses',
        price: 3000,
        category: 'Glasses',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
        variants: ['Standard'],
        colors: ['Gold', 'Silver'],
        isNew: true
    },
    {
        id: '5',
        name: 'Urban Running Shoes',
        price: 8500,
        category: 'Shoes',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
        variants: ['40', '41', '42', '43', '44'],
        colors: ['Red/White', 'Black/Grey'],
    },
    {
        id: '6',
        name: 'Smart Slim Fit Blazer',
        price: 15000,
        category: 'Men',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
        variants: ['M', 'L', 'XL'],
        colors: ['Navy', 'Black', 'Grey'],
    },
];

// Routes
app.get('/', (req, res) => {
    res.send('Smart Fashion Store API is running');
});

// GET site content
app.get('/api/content', (req, res) => {
    res.json(siteContent);
});

// UPDATE site content
app.put('/api/content', (req, res) => {
    siteContent = { ...siteContent, ...req.body };
    res.json(siteContent);
});

// CREATE product
app.post('/api/products', (req, res) => {
    const newProduct = {
        id: uuidv4(),
        ...req.body
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// GET all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// GET single product
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
});

// ... existing routes ...

// Admin Login (Mock)
app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@demo.com' && password === 'admin123') {
        res.json({ token: 'mock-admin-token-123', user: { name: 'Admin User', email } });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
    products = products.filter(p => p.id !== req.params.id);
    res.json({ message: 'Product deleted' });
});

// UPDATE product (simple mock)
app.put('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
        products[index] = { ...products[index], ...req.body };
        res.json(products[index]);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// AI Size Recommendation Mock Endpoint
// ... existing ai route ...
app.post('/api/ai/recommend-size', (req, res) => {
    const { height, weight, gender } = req.body;

    // Simple mock logic
    let size = 'M';
    if (height > 180 || weight > 90) size = 'XL';
    else if (height > 175 || weight > 80) size = 'L';
    else if (height < 160 || weight < 50) size = 'S';

    res.json({ recommendedSize: size, confidence: 0.95 });
});

app.listen(port, () => {
    console.log(`Backend Server running on port ${port}`);
});
