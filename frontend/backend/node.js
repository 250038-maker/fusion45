const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware'lar
app.use(cors());
app.use(express.json());

// ==========================================
// 1. MA'LUMOTLAR BAZASI SIMULYATSIYASI (IN-MEMORY DB)
// (PostgreSQL/MySQL ulanmagan taqdirda ham 100% ishlashi uchun)
// ==========================================

let users = [
    {
        id: 1,
        full_name: "Azizbek Karimov",
        email: "azizbek@fusion4.uz",
        phone: "+998901234567",
        password: "123",
        role: "agent"
    }
];

let bookings = [];

let properties = [
    {
        id: 1,
        title: "Skyper Pool Apartment",
        listing_type: "rent",
        category: "Apartments",
        price: 1200,
        location: "Tashkent City, Shayxontohur",
        city: "Toshkent",
        bedrooms: 3,
        bathrooms: 2,
        area_sqft: 130,
        badge: "Featured",
        badgeColor: "bg-indigo-600",
        description: "Tashkent City bog'iga qaragan panoramali derazalarga ega, barcha zamonaviy maishiy texnika va mebellar bilan jihozlangan shinam kvartira.",
        image_url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Luxury Villa in Mirzo Ulugbek",
        listing_type: "buy",
        category: "Villas",
        price: 275000,
        location: "Qorasuv-1, Mirzo Ulug'bek",
        city: "Toshkent",
        bedrooms: 4,
        bathrooms: 4,
        area_sqft: 250,
        badge: "New",
        badgeColor: "bg-emerald-500",
        description: "Sokin mahallada joylashgan, yozgi basseyn, yashil hovli va 2 ta mashina uchun yopiq garajga ega hashamatli uy.",
        image_url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Cedar Residence",
        listing_type: "rent",
        category: "Apartments",
        price: 850,
        location: "Yunusobod, Bodomzor",
        city: "Toshkent",
        bedrooms: 2,
        bathrooms: 2,
        area_sqft: 90,
        badge: "Popular",
        badgeColor: "bg-amber-500",
        description: "Bodomzor metrosidan 3 daqiqalik piyoda masofada. Oilaviy yashash uchun juda qulay va xavfsiz turar-joy majmuasi.",
        image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Lakeside Apartment",
        listing_type: "rent",
        category: "Apartments",
        price: 1450,
        location: "Yakkasaroy, Seoul Mun",
        city: "Toshkent",
        bedrooms: 3,
        bathrooms: 3,
        area_sqft: 150,
        badge: "New",
        badgeColor: "bg-emerald-500",
        description: "Anhor kanali bo'yida joylashgan, zamonaviy dizayndagi keng kvartira. Yaqin atrofda restoranlar, supermarket va fitness markazi mavjud.",
        image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Nest One Panoramic Studio",
        listing_type: "rent",
        category: "Apartments",
        price: 1600,
        location: "Shayxontohur, Nest One",
        city: "Toshkent",
        bedrooms: 2,
        bathrooms: 1,
        area_sqft: 85,
        badge: "Premium",
        badgeColor: "bg-purple-600",
        description: "Osmono'par binoning 28-qavatida joylashgan, butun shahar kaftdek ko'rinadigan smart-kvartira.",
        image_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Green Park Family Townhouse",
        listing_type: "rent",
        category: "Villas",
        price: 2100,
        location: "Mirzo Ulug'bek, Lokomotiv bog'i",
        city: "Toshkent",
        bedrooms: 4,
        bathrooms: 3,
        area_sqft: 210,
        badge: "Featured",
        badgeColor: "bg-indigo-600",
        description: "Yashil hududda joylashgan 2 qavatli shinam taunxaus, bolalar maydonchasi va qo'riqlanadigan hudud.",
        image_url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        title: "IT Park Business Office",
        listing_type: "commercial",
        category: "Office",
        price: 1800,
        location: "Mirzo Ulug'bek, IT Park",
        city: "Toshkent",
        bedrooms: 3,
        bathrooms: 2,
        area_sqft: 140,
        badge: "Hot",
        badgeColor: "bg-rose-500",
        description: "IT jamoalar va startaplar uchun tayyor ta'mirlangan, tezkor internetga ega zamonaviy ofis.",
        image_url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "Boulevard Loft Apartment",
        listing_type: "rent",
        category: "Apartments",
        price: 1100,
        location: "Shayxontohur, Boulevard",
        city: "Toshkent",
        bedrooms: 2,
        bathrooms: 2,
        area_sqft: 95,
        badge: "Popular",
        badgeColor: "bg-amber-500",
        description: "Yevropa uslubidagi sayilgoh ko'chasida joylashgan, baland shiftli va yorug' kvartira.",
        image_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    }
];

// ==========================================
// 2. AUTHENTICATION ENDPOINTS (KIRISH / RO'YXATDAN O'TISH)
// ==========================================

app.post('/api/auth/login', (req, res) => {
    const { identifier, password } = req.body;
    const user = users.find(u => u.email === identifier || u.phone === identifier);

    if (!user) {
        // Demo uchun yangi foydalanuvchini avtomatik qabul qilish
        return res.status(200).json({
            success: true,
            message: "Tizimga muvaffaqiyatli kirdingiz!",
            token: "fusion4_jwt_token_" + Date.now(),
            user: { full_name: identifier, role: "user" }
        });
    }

    res.status(200).json({
        success: true,
        message: `Xush kelibsiz, ${user.full_name}!`,
        token: "fusion4_jwt_token_" + user.id,
        user: { id: user.id, full_name: user.full_name, role: user.role }
    });
});

// ==========================================
// 3. PROPERTIES CRUD ENDPOINTS (KVARTIRALAR API)
// ==========================================

// Barcha kvartiralarni olish va filtrlash
app.get('/api/properties', (req, res) => {
    try {
        const { type, location, category, maxPrice } = req.query;
        let filtered = [...properties];

        if (type && type !== 'all') {
            filtered = filtered.filter(p => p.listing_type.toLowerCase() === type.toLowerCase());
        }
        if (location) {
            filtered = filtered.filter(p =>
                p.location.toLowerCase().includes(location.toLowerCase()) ||
                p.title.toLowerCase().includes(location.toLowerCase())
            );
        }
        if (category && category !== 'All') {
            filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }
        if (maxPrice) {
            filtered = filtered.filter(p => p.price <= Number(maxPrice));
        }

        res.status(200).json({
            success: true,
            count: filtered.length,
            data: filtered
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server xatosi", error: error.message });
    }
});

// Bitta kvartirani ID bo'yicha olish
app.get('/api/properties/:id', (req, res) => {
    const prop = properties.find(p => p.id === Number(req.params.id));
    if (!prop) {
        return res.status(404).json({ success: false, message: "Kvartira topilmadi" });
    }
    res.status(200).json({ success: true, data: prop });
});

// Yangi e'lon qo'shish
app.post('/api/properties', (req, res) => {
    try {
        const newProperty = {
            id: properties.length + 1,
            title: req.body.title || "Yangi kvartira",
            listing_type: req.body.listing_type || "rent",
            category: req.body.category || "Apartments",
            price: Number(req.body.price) || 500,
            location: req.body.location || "Toshkent",
            city: req.body.city || "Toshkent",
            bedrooms: Number(req.body.bedrooms) || 1,
            bathrooms: Number(req.body.bathrooms) || 1,
            area_sqft: Number(req.body.area_sqft) || 60,
            description: req.body.description || "Barcha qulayliklarga ega zamonaviy xonadon.",
            badge: "New",
            badgeColor: "bg-emerald-500",
            image_url: req.body.image_url || "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
        };

        properties.unshift(newProperty);
        res.status(201).json({
            success: true,
            message: "Yangi e'lon muvaffaqiyatli yaratildi",
            data: newProperty
        });
    } catch (error) {
        res.status(400).json({ success: false, message: "Ma'lumot qo'shishda xatolik" });
    }
});

// E'lonni o'chirish
app.delete('/api/properties/:id', (req, res) => {
    const id = Number(req.params.id);
    const initialLength = properties.length;
    properties = properties.filter(p => p.id !== id);

    if (properties.length === initialLength) {
        return res.status(404).json({ success: false, message: "O'chirish uchun e'lon topilmadi" });
    }
    res.status(200).json({ success: true, message: "E'lon muvaffaqiyatli o'chirildi" });
});

// ==========================================
// 4. BOOKING / KO'RISHGA YOZILISH ENDPOINT
// ==========================================

app.post('/api/bookings', (req, res) => {
    const booking = {
        id: bookings.length + 1,
        property_id: req.body.property_id,
        client_phone: req.body.client_phone || "+998900000000",
        status: "Kutilmoqda",
        created_at: new Date().toISOString()
    };
    bookings.push(booking);
    res.status(201).json({
        success: true,
        message: "Uyni ko'rishga ariza qabul qilindi!",
        data: booking
    });
});

// Serverni ishga tushirish
app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 Fusion4 Backend Server ishga tushdi!`);
    console.log(`📡 Manzil: http://localhost:${PORT}`);
    console.log(`📋 API Endpoint: http://localhost:${PORT}/api/properties`);
    console.log(`=================================================`);
});