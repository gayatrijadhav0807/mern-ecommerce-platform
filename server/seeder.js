const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const users = require('./data/users');
const products = require('./data/products');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        console.log('Starting data import...');
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();
        console.log('Existing data cleared.');

        const createdUsers = await User.insertMany(users);
        const adminUser = createdUsers[0]._id;

        console.log(`Loaded ${products.length} products from data file.`);
        const sampleProducts = products.map((product) => {
            const mockReviews = [
                {
                    name: 'Aditi Sharma',
                    rating: 5,
                    comment: 'Absolutely love this product! Great quality.',
                    user: adminUser
                },
                {
                    name: 'Rahul Verma',
                    rating: 4,
                    comment: 'Good value for money. Delivery was quick.',
                    user: adminUser
                },
                {
                    name: 'Priya Singh',
                    rating: 5,
                    comment: 'Exceeded my expectations. Will buy again!',
                    user: adminUser
                }
            ];

            // Recalculate rating stats
            const numReviews = product.reviews ? product.reviews.length : mockReviews.length;
            const rating = product.rating || 4.7; // Default high rating if missing

            return {
                ...product,
                user: adminUser,
                reviews: product.reviews || mockReviews,
                numReviews,
                rating
            };
        });

        await Product.insertMany(sampleProducts);
        console.log(`Inserted ${sampleProducts.length} products into database.`);

        console.log('Data Imported!'.green.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!'.red.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
