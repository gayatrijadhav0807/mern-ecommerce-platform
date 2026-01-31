const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        // Auto-seeding logic
        const Product = require('../models/Product');
        const User = require('../models/User');
        const products = require('../data/products');
        const users = require('../data/users');

        const productCount = await Product.countDocuments();
        if (productCount < 18) {
            console.log('Detected missing products. Auto-seeding database...');
            await Product.deleteMany();
            await User.deleteMany();

            const createdUsers = await User.insertMany(users);
            const adminUser = createdUsers[0]._id;

            const sampleProducts = products.map((product) => {
                return { ...product, user: adminUser };
            });

            await Product.insertMany(sampleProducts);
            console.log('Database seeded with 12 products successfully!');
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
