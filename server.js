const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// قاعدة بيانات مؤقتة - Temporary Database
let users = [
  { id: 1, name: 'أحمد', email: 'ahmed@example.com' },
  { id: 2, name: 'فاطمة', email: 'fatima@example.com' },
];

let products = [
  { id: 1, name: 'منتج أ', price: 100, stock: 50 },
  { id: 2, name: 'منتج ب', price: 150, stock: 30 },
  { id: 3, name: 'منتج ج', price: 200, stock: 20 },
];

// ────────────────────── المصادقة - Authentication ──────────────────────

// تسجيل
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة - All fields required' });
  }
  
  const newUser = { id: Date.now(), name, email };
  users.push(newUser);
  res.status(201).json({ message: 'تم التسجيل بنجاح - Registered successfully', user: newUser });
});

// تسجيل الدخول
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return res.status(401).json({ error: 'بيانات الدخول غير صحيحة - Invalid credentials' });
  }
  
  res.json({ message: 'تم تسجيل الدخول - Logged in', token: 'JWT_TOKEN_HERE', user });
});

// ────────────────────── المستخدمين - Users ──────────────────────

// الحصول على جميع المستخدمين
app.get('/api/users', (req, res) => {
  res.json(users);
});

// الحصول على مستخدم واحد
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'المستخدم غير موجود - User not found' });
  }
});

// تحديث المستخدم
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (user) {
    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;
    res.json({ message: 'تم التحديث - Updated', user });
  } else {
    res.status(404).json({ error: 'المستخدم غير موجود - User not found' });
  }
});

// ────────────────────── المنتجات - Products ──────────────────────

// الحصول على جميع المنتجات
app.get('/api/products', (req, res) => {
  res.json(products);
});

// إنشاء منتج جديد
app.post('/api/products', (req, res) => {
  const { name, price, stock } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'الاسم والسعر مطلوبان - Name and price required' });
  }
  
  const newProduct = { id: Date.now(), name, price, stock: stock || 0 };
  products.push(newProduct);
  res.status(201).json({ message: 'تم إنشاء المنتج - Product created', product: newProduct });
});

// تحديث المنتج
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (product) {
    if (req.body.name) product.name = req.body.name;
    if (req.body.price) product.price = req.body.price;
    if (req.body.stock !== undefined) product.stock = req.body.stock;
    res.json({ message: 'تم التحديث - Updated', product });
  } else {
    res.status(404).json({ error: 'المنتج غير موجود - Product not found' });
  }
});

// حذف المنتج
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json({ message: 'تم الحذف - Deleted' });
});

// ────────────────────── الإحصائيات - Stats ──────────────────────

app.get('/api/stats', (req, res) => {
  res.json({
    usersCount: users.length,
    productsCount: products.length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'الـ endpoint غير موجود - Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🔧 REST API Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api`);
});
