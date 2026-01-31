const Product = require('../models/Product');

// @desc    Get AI Recommendations
// @route   GET /api/ai/recommendations
// @access  Public
const getRecommendations = async (req, res) => {
    try {
        const { category, id } = req.query;
        let products;

        if (category) {
            // Find products in same category, exclude current ID if provided
            const query = {
                category: { $regex: category, $options: 'i' }
            };

            if (id) {
                query._id = { $ne: id };
            }

            products = await Product.find(query).limit(5);
        } else {
            // Fallback if no category: just get randoms but fewer
            const count = await Product.countDocuments();
            const random = Math.floor(Math.random() * (count - 4));
            products = await Product.find({}).skip(Math.max(0, random)).limit(4);
        }

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getRecommendations,
};
