const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ma'lumotlar bazasi jadvaliga mos boshlang'ich ma'lumotlar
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
        description: "Tashkent City bog'iga qaragan panoramali derazalarga ega shinam kvartira.",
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
        description: "Yozgi basseyn va yashil hovliga ega zamonaviy villa.",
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
        description: "Bodomzor metrosi yaqinidagi oilaviy turar-joy majmuasi.",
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
        description: "Anhor kanali bo'yida joylashgan keng va yorug' xonadon.",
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
        description: "Osmono'par binoning 28-qavatida joylashgan smart-kvartira.",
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
        description: "Yashil hududda joylashgan 2 qavatli shinam taunxaus.",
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
        description: "IT jamoalar uchun tayyor ta'mirlangan zamonaviy ofis.",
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
        description: "Sayilgoh ko'chasida joylashgan yorug' kvartira.",
        image_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    }
];

// 1. Barcha uylarni olish (GET)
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
                p.city.toLowerCase().includes(location.toLowerCase())
            );
        }
        if (category && category !== 'All') {
            filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }
        if (maxPrice) {
            filtered = filtered.filter(p => p.price <= Number(maxPrice));
        }

        res.status(200).json({ success: true, count: filtered.length, data: filtered });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server xatosi", error: error.message });
    }
});

// 2. Yangi e'lon qo'shish (POST)
app.post('/api/properties', (req, res) => {
    try {
        const newProperty = {
            id: properties.length + 1,
            ...req.body,
            badge: "New"
        };
        properties.unshift(newProperty);
        res.status(201).json({ success: true, data: newProperty });
    } catch (error) {
        res.status(400).json({ success: false, message: "Ma'lumot qo'shishda xatolik" });
    }
});

// 3. E'lonni o'chirish (DELETE)
app.delete('/api/properties/:id', (req, res) => {
    const id = Number(req.params.id);
    properties = properties.filter(p => p.id !== id);
    res.status(200).json({ success: true, message: "E'lon o'chirildi" });
});

app.listen(PORT, () => {
    console.log(`Fusion4 Backend serveri http://localhost:${PORT} portida ishlamoqda`);
});