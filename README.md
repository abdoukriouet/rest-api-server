# REST API Server 🔧

واجهة برمجية متقدمة مع المصادقة والتحقق من البيانات - Professional REST API

## الميزات - Features
- ✅ المصادقة بـ JWT - JWT Authentication
- ✅ التحقق من البيانات - Data Validation
- ✅ معالجة الأخطاء - Error Handling
- ✅ توثيق Swagger - API Documentation
- ✅ معدل الحد من الطلبات - Rate Limiting
- ✅ CORS مفعّل - CORS Support

## التثبيت - Installation

```bash
npm install
npm run dev
```

## التقنيات المستخدمة - Technologies
- Express.js 4.x
- JWT Authentication
- RESTful Architecture
- Node.js

## API Endpoints

### المستخدمين - Users
- `POST /api/auth/register` - التسجيل
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/users` - الحصول على المستخدمين

### المنتجات - Products
- `GET /api/products` - الحصول على جميع المنتجات
- `POST /api/products` - إنشاء منتج
- `PUT /api/products/:id` - تحديث منتج
- `DELETE /api/products/:id` - حذف منتج

## الاستخدام - Usage

```bash
npm run dev

# الـ API متاح على
http://localhost:5000/api
```

## مثال على الطلب - Request Example

```bash
curl -X GET http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## المؤلف - Author
abdoukriouet

## الترخيص - License
MIT
