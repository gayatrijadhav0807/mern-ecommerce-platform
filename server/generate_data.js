const fs = require('fs');
const path = require('path');

// Output file path
const OUTPUT_FILE = path.join(__dirname, 'data', 'products.js');

// Available local images (based on list_dir output)
const images = {
    tshirt: '/images/tshirt.jpg',
    tshirt_black: '/images/tshirt_black.png',
    tshirt_white: '/images/tshirt_white.png',
    tshirt_graphic: '/images/tshirt_graphic.png',
    tshirt_polo: '/images/tshirt_polo.png',
    shirt: '/images/shirt_formal.png',
    shirt_checkered: '/images/shirt_checkered.png',
    jeans: '/images/jeans.jpg',
    jacket: '/images/jacket.jpg',
    dress: '/images/dress.jpg',
    shoes: '/images/shoes.jpg',
    watch: '/images/watch.jpg',
    sunglasses: '/images/sunglasses.jpg',
    airpods: '/images/airpods.jpg',
    headphones: '/images/airpods.jpg', // reusing airpods for general headphones if needed, or specific
    alexa: '/images/alexa.jpg',
    camera: '/images/camera.jpg',
    mouse: '/images/mouse.jpg',
    phone: '/images/phone.jpg',
    playstation: '/images/playstation.jpg',
    monitor: '/images/monitor.jpg',
    moisturizer: '/images/moisturizer.jpg',
    serum: '/images/serum.jpg',
    sunscreen: '/images/sunscreen.jpg',
    buds: '/images/buds.jpg',
};

// Category Mapping (Menu Hierarchy -> Image)
const categoryMap = [
    // --- MEN ---
    { category: 'Men', subCategory: 'T-Shirts', image: images.tshirt_black, keywords: ['Polo', 'V-Neck', 'Crew Neck', 'Printed'] },
    { category: 'Men', subCategory: 'Casual Shirts', image: images.shirt_checkered, keywords: ['Slim Fit', 'Checkered', 'Linen', 'Cotton'] },
    { category: 'Men', subCategory: 'Formal Shirts', image: images.shirt, keywords: ['Solid', 'Striped', 'Office Wear'] },
    { category: 'Men', subCategory: 'Sweatshirts', image: images.jacket, keywords: ['Hooded', 'Crew Neck', 'Fleece'] }, // Proxy
    { category: 'Men', subCategory: 'Sweaters', image: images.jacket, keywords: ['Knitted', 'Cardigan', 'Woolen'] }, // Proxy
    { category: 'Men', subCategory: 'Jackets', image: images.jacket, keywords: ['Bomber', 'Leather', 'Denim'] },
    { category: 'Men', subCategory: 'Blazers & Coats', image: images.shirt, keywords: ['Formal', 'Tuxedo', 'Wedding'] }, // Proxy
    { category: 'Men', subCategory: 'Suits', image: images.shirt, keywords: ['3-Piece', 'Slim Fit'] }, // Proxy
    { category: 'Men', subCategory: 'Rain Jackets', image: images.jacket, keywords: ['Waterproof', 'Windcheater'] },
    { category: 'Men', subCategory: 'Jeans', image: images.jeans, keywords: ['Skinny', 'Tapered', 'Ripped', 'Regular'] },
    { category: 'Men', subCategory: 'Casual Trousers', image: images.jeans, keywords: ['Chinos', 'Cargos'] }, // Proxy
    { category: 'Men', subCategory: 'Formal Trousers', image: images.jeans, keywords: ['Pleated', 'Slim Fit'] }, // Proxy
    { category: 'Men', subCategory: 'Shorts', image: images.jeans, keywords: ['Cotton', 'Denim', 'Bermuda'] }, // Proxy
    { category: 'Men', subCategory: 'Track Pants & Joggers', image: images.jeans, keywords: ['Sporty', 'Cotton'] }, // Proxy
    { category: 'Men', subCategory: 'Casual Shoes', image: images.shoes, keywords: ['Sneakers', 'Loafers', 'Canvas'] },
    { category: 'Men', subCategory: 'Sports Shoes', image: images.shoes, keywords: ['Running', 'Training', 'Walking'] },
    { category: 'Men', subCategory: 'Formal Shoes', image: images.shoes, keywords: ['Oxfords', 'Derbys', 'Monks'] }, // Proxy
    { category: 'Men', subCategory: 'Sneakers', image: images.shoes, keywords: ['High-Top', 'Chunky', 'Classic'] },
    { category: 'Men', subCategory: 'Sandals & Floaters', image: images.shoes, keywords: ['Leather', 'Comfort'] }, // Proxy
    { category: 'Men', subCategory: 'Flip Flops', image: images.shoes, keywords: ['Rubber', 'Printed'] }, // Proxy
    { category: 'Men', subCategory: 'Socks', image: images.shoes, keywords: ['Ankle', 'Crew'] }, // Proxy
    { category: 'Men', subCategory: 'Watches', image: images.watch, keywords: ['Analog', 'Digital', 'Smart'] },
    { category: 'Men', subCategory: 'Sunglasses & Frames', image: images.sunglasses, keywords: ['Aviator', 'Wayfarer', 'Round'] },
    { category: 'Men', subCategory: 'Wallets', image: images.watch, keywords: ['Leather', 'Card Holder'] }, // Proxy
    { category: 'Men', subCategory: 'Belts', image: images.watch, keywords: ['Leather', 'Reversible'] }, // Proxy
    { category: 'Men', subCategory: 'Fragrances', image: images.serum, keywords: ['Perfume', 'Deo'] }, // Proxy

    // --- WOMEN ---
    { category: 'Women', subCategory: 'Kurtas & Suits', image: images.dress, keywords: ['Anarkali', 'Straight', 'Printed'] },
    { category: 'Women', subCategory: 'Kurtis, Tunics & Tops', image: images.dress, keywords: ['Short', 'Embroidered'] },
    { category: 'Women', subCategory: 'Sarees', image: images.dress, keywords: ['Silk', 'Georgette', 'Cotton'] },
    { category: 'Women', subCategory: 'Ethnic Wear', image: images.dress, keywords: ['Lehenga', 'Gown'] },
    { category: 'Women', subCategory: 'Dresses', image: images.dress, keywords: ['Maxi', 'Midi', 'Floral'] },
    { category: 'Women', subCategory: 'Tops', image: images.dress, keywords: ['Crop', 'Tank', 'Blouse'] }, // Proxy
    { category: 'Women', subCategory: 'Tshirts', image: images.tshirt_graphic, keywords: ['Graphic', 'Solid'] },
    { category: 'Women', subCategory: 'Jeans', image: images.jeans, keywords: ['Skinny', 'Mom Fit', 'Flare'] },
    { category: 'Women', subCategory: 'Trousers & Capris', image: images.jeans, keywords: ['Formal', 'Culottes'] },
    { category: 'Women', subCategory: 'Shorts & Skirts', image: images.jeans, keywords: ['Denim', 'Mini'] },
    { category: 'Women', subCategory: 'Co-ords', image: images.dress, keywords: ['Matching Set'] },
    { category: 'Women', subCategory: 'Playsuits', image: images.dress, keywords: ['Floral', 'Solid'] },
    { category: 'Women', subCategory: 'Jumpsuits', image: images.dress, keywords: ['Casual', 'Party'] },
    { category: 'Women', subCategory: 'Sweaters & Sweatshirts', image: images.jacket, keywords: ['Pullover', 'Hoodie'] },
    { category: 'Women', subCategory: 'Jackets & Coats', image: images.jacket, keywords: ['Trench', 'Denim'] },
    { category: 'Women', subCategory: 'Blazers & Waistcoats', image: images.jacket, keywords: ['Formal', 'Casual'] },
    { category: 'Women', subCategory: 'Flats', image: images.shoes, keywords: ['Sandals', 'Slippers'] }, // Proxy
    { category: 'Women', subCategory: 'Casual Shoes', image: images.shoes, keywords: ['Sneakers', 'Slip-ons'] },
    { category: 'Women', subCategory: 'Heels', image: images.shoes, keywords: ['Stilettos', 'Block Heels'] }, // Proxy
    { category: 'Women', subCategory: 'Boots', image: images.shoes, keywords: ['Ankle', 'High'] }, // Proxy
    { category: 'Women', subCategory: 'Sports Shoes & Floaters', image: images.shoes, keywords: ['Running', 'Walking'] },
    { category: 'Women', subCategory: 'Lingerie & Sleepwear', image: images.dress, keywords: ['Bra', 'Briefs', 'Night Suit'] }, // Proxy
    { category: 'Women', subCategory: 'Beauty & Personal Care', image: images.moisturizer, keywords: ['Makeup', 'Skincare'] },
    { category: 'Women', subCategory: 'Gadgets', image: images.watch, keywords: ['Smartwatch'] }, // Proxy
    { category: 'Women', subCategory: 'Jewellery', image: images.watch, keywords: ['Earrings', 'Necklace'] }, // Proxy
    { category: 'Women', subCategory: 'Handbags, Bags & Wallets', image: images.watch, keywords: ['Tote', 'Sling', 'Clutch'] }, // Proxy

    // --- KIDS ---
    { category: 'Kids', subCategory: 'Boys Clothing', image: images.tshirt_superhero, keywords: ['T-Shirt', 'Shorts', 'Set'] },
    { category: 'Kids', subCategory: 'Girls Clothing', image: images.dress, keywords: ['Dress', 'Frock', 'Top'] },
    { category: 'Kids', subCategory: 'Footwear', image: images.shoes, keywords: ['Sandals', 'School Shoes'] },
    { category: 'Kids', subCategory: 'Toys & Games', image: images.playstation, keywords: ['Action Figure', 'Puzzle'] }, // Proxy
    { category: 'Kids', subCategory: 'Infants', image: images.tshirt_graphic, keywords: ['Romper', 'Onesie'] }, // Proxy

    // --- HOME ---
    { category: 'Home', subCategory: 'Bed Linen & Furnishing', image: images.tshirt_white, keywords: ['Bedsheet', 'Pillow Cover'] }, // Proxy: using white texture
    { category: 'Home', subCategory: 'Flooring', image: images.tshirt_camo, keywords: ['Carpet', 'Rug'] }, // Proxy: using pattern
    { category: 'Home', subCategory: 'Bath', image: images.moisturizer, keywords: ['Towel', 'Robe'] }, // Proxy
    { category: 'Home', subCategory: 'Lamps & Lighting', image: images.alexa, keywords: ['Lamp', 'Light'] }, // Proxy
    { category: 'Home', subCategory: 'Home Décor', image: images.watch, keywords: ['Clock', 'Vase'] }, // Proxy
    { category: 'Home', subCategory: 'Kitchen & Table', image: images.alexa, keywords: ['Mug', 'Dinner Set'] }, // Proxy

    // --- BEAUTY ---
    { category: 'Beauty', subCategory: 'Makeup', image: images.moisturizer, keywords: ['Lipstick', 'Foundation'] }, // Proxy
    { category: 'Beauty', subCategory: 'Skincare, Bath & Body', image: images.serum, keywords: ['Cleanser', 'Moisturizer'] },
    { category: 'Beauty', subCategory: 'Haircare', image: images.moisturizer, keywords: ['Shampoo', 'Oil'] },
    { category: 'Beauty', subCategory: 'Fragrances', image: images.serum, keywords: ['Perfume', 'Mist'] },
    { category: 'Beauty', subCategory: 'Appliances', image: images.alexa, keywords: ['Dryer', 'Straightener'] }, // Proxy
    { category: 'Beauty', subCategory: 'Men\'s Grooming', image: images.moisturizer, keywords: ['Trimmer', 'Beard Oil'] },

    // --- ELECTRONICS ---
    { category: 'Electronics', subCategory: 'Mobiles & Tablets', image: images.phone, keywords: ['Smartphone', 'Tablet'] },
    { category: 'Electronics', subCategory: 'Computers & Accessories', image: images.mouse, keywords: ['Laptop', 'Mouse', 'Keyboard'] },
    { category: 'Electronics', subCategory: 'Audio & Video', image: images.airpods, keywords: ['Headphones', 'Speaker'] },
    { category: 'Electronics', subCategory: 'Cameras & Auto', image: images.camera, keywords: ['DSLR', 'Action Cam'] },
    { category: 'Electronics', subCategory: 'Power & Accessories', image: images.alexa, keywords: ['Power Bank', 'Charger'] },

    // --- GENZ ---
    { category: 'GenZ', subCategory: 'Streetwear', image: images.tshirt_oversized, keywords: ['Oversized Tee', 'Cargo Pants'] },
    { category: 'GenZ', subCategory: 'Sneakers', image: images.shoes, keywords: ['Chunky Sneakers'] },
    { category: 'GenZ', subCategory: 'Accessories', image: images.sunglasses, keywords: ['Beanie', 'Chains'] },
];

const brands = ['Urban Aura', 'Roadster', 'H&M', 'Nike', 'Adidas', 'Puma', 'Levi\'s', 'Zara', 'Mango', 'FabIndia', 'Samsung', 'Apple', 'Sony', 'Philips'];

function generateProducts() {
    const products = [];
    const NUM_PRODUCTS_PER_SUBCATEGORY = 12; // Generate 12 products per subcategory

    categoryMap.forEach((mapping) => {
        for (let i = 1; i <= NUM_PRODUCTS_PER_SUBCATEGORY; i++) {
            const brand = brands[Math.floor(Math.random() * brands.length)];
            const keyword = mapping.keywords[Math.floor(Math.random() * mapping.keywords.length)];
            const price = Math.floor(Math.random() * 5000) + 499;
            const rating = (Math.random() * (5 - 3.5) + 3.5).toFixed(1);
            const numReviews = Math.floor(Math.random() * 100);

            products.push({
                name: `${brand} ${keyword} ${mapping.subCategory} - Variant ${i}`,
                image: mapping.image,
                description: `High quality ${keyword} style ${mapping.subCategory} from ${brand}. Perfect for daily use and special occasions. Features premium material and excellent craftsmanship.`,
                brand: brand,
                category: mapping.category, // Main category for filtering if needed
                subCategory: mapping.subCategory, // Adding specific subcategory tag if useful, primarily we map 'category' to main or use exact string
                price: price,
                countInStock: Math.floor(Math.random() * 100),
                rating: Number(rating),
                numReviews: numReviews,
            });
        }
    });

    return products;
}

const allProducts = generateProducts();

const fileContent = `const products = ${JSON.stringify(allProducts, null, 4)};\n\nmodule.exports = products;`;

fs.writeFile(OUTPUT_FILE, fileContent, (err) => {
    if (err) {
        console.error('Error writing products file:', err);
    } else {
        console.log(`Successfully generated ${allProducts.length} products in ${OUTPUT_FILE}`);
    }
});
