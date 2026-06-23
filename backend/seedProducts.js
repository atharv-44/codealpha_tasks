require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/Product");

const sampleProducts = [
    {
        name: "Wireless Headphones",
        description: "Noise-cancelling over-ear headphones with 30-hour battery life.",
        price: 2999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        category: "Audio",
        stock: 25
    },
    {
        name: "Mechanical Keyboard",
        description: "RGB backlit mechanical keyboard with blue switches.",
        price: 4499,
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
        category: "Accessories",
        stock: 18
    },
    {
        name: "Smart Watch",
        description: "Fitness tracking smartwatch with heart-rate monitor and GPS.",
        price: 5999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        category: "Wearables",
        stock: 12
    },
    {
        name: "USB-C Hub",
        description: "7-in-1 USB-C hub with HDMI, SD card reader, and fast charging.",
        price: 1999,
        image: "https://images.unsplash.com/photo-1625729147590-4d3e7f1c2e3a?w=400",
        category: "Accessories",
        stock: 30
    },
    {
        name: "Portable SSD 1TB",
        description: "High-speed external SSD with USB 3.2 Gen 2 support.",
        price: 7499,
        image: "https://images.unsplash.com/photo-1597872200963-2bca5a755171?w=400",
        category: "Storage",
        stock: 15
    },
    {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with adjustable DPI and silent clicks.",
        price: 1299,
        image: "https://images.unsplash.com/photo-1527864551657-27d1140b9d90?w=400",
        category: "Accessories",
        stock: 40
    }
];

async function seedProducts() {

    await connectDB();

    const existingCount = await Product.countDocuments();

    if (existingCount > 0) {
        console.log(`Database already has ${existingCount} products. Skipping seed.`);
        process.exit(0);
    }

    await Product.insertMany(sampleProducts);

    console.log(`Seeded ${sampleProducts.length} products successfully.`);
    process.exit(0);

}

seedProducts().catch((error) => {
    console.error("Seed failed:", error.message);
    process.exit(1);
});
