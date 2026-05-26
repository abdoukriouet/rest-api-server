# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
استخدم JWT Token في الـ Header:
```
Authorization: Bearer YOUR_TOKEN
```

## Endpoints

### Authentication Routes
- POST `/auth/register` - تسجيل حساب جديد
- POST `/auth/login` - تسجيل الدخول

### User Routes
- GET `/users` - الحصول على جميع المستخدمين
- GET `/users/:id` - الحصول على مستخدم معين
- PUT `/users/:id` - تحديث المستخدم
- DELETE `/users/:id` - حذف المستخدم

### Product Routes
- GET `/products` - الحصول على جميع المنتجات
- POST `/products` - إضافة منتج جديد
- PUT `/products/:id` - تحديث منتج
- DELETE `/products/:id` - حذف منتج

### Stats Route
- GET `/stats` - الإحصائيات العامة
