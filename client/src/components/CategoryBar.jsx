import React from 'react';
import { Link } from 'react-router-dom';

const CategoryBar = () => {
    const categories = [
        { name: 'Mobiles & Tablets', image: '/images/nav_mobiles.png', link: '/search/Mobiles' },
        { name: 'Fashion', image: '/images/nav_fashion.png', link: '/search/Fashion' },
        { name: 'Electronics', image: '/images/nav_electronics.png', link: '/search/Electronics' },
        { name: 'TVs & Appliances', image: '/images/nav_tv_appliances.png', link: '/search/Appliances' },
        { name: 'Home & Furniture', image: '/images/nav_home.png', link: '/search/Home' },
        { name: 'Beauty, Food..', image: '/images/nav_beauty.png', link: '/search/Beauty' },
        { name: 'Grocery', image: '/images/nav_grocery.png', link: '/search/Grocery' },
    ];

    return (
        <div className="category-bar-container-small">
            <div className="category-bar-small">
                {categories.map((cat, index) => (
                    <Link to={cat.link} key={index} className="category-item-small">
                        <div className="category-image-wrapper-small">
                            <img src={cat.image} alt={cat.name} className="category-image-small" />
                        </div>
                        <span className="category-label-small">{cat.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategoryBar;
