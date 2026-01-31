import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    // --- PART 1: MAIN HERO SLIDER DATA ---
    const banners = [
        {
            id: 1,
            image: '/images/banner1.jpg',
            title: 'Summer Collection',
            subtitle: 'Up to 50% Off',
            link: '/search/fashion'
        },
        {
            id: 2,
            image: '/images/banner2.jpg',
            title: 'New Arrivals',
            subtitle: 'Check out the latest trends',
            link: '/search/new'
        },
        {
            id: 3,
            image: '/images/banner3.jpg',
            title: 'Beauty Bonanza',
            subtitle: 'Glow up with our new skincare range',
            link: '/search/beauty'
        }
    ];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(current === banners.length - 1 ? 0 : current + 1);
        }, 5000);
        return () => clearInterval(timer);
    }, [current, banners.length]);


    // --- PART 2: RISING STARS DATA ---
    const categories = [
        {
            id: 1,
            image: '/images/tshirt.jpg',
            brand: 'Urban Aura',
            tagline: 'Little Fashion, Big Smiles',
            discount: 'Min. 50% Off',
            link: '/search/fashion'
        },
        {
            id: 2,
            image: '/images/dress.jpg',
            brand: 'Nautinati',
            tagline: 'Trendy Looks for Stars',
            discount: 'Min. 60% Off',
            link: '/search/fashion'
        },
        {
            id: 3,
            image: '/images/jeans.jpg',
            brand: 'Levis',
            tagline: 'Confidence Starts Within',
            discount: 'Min. 40% Off',
            link: '/search/fashion'
        },
        {
            id: 4,
            image: '/images/jacket.jpg',
            brand: 'Roadster',
            tagline: 'Where Elegance Meets Comfort',
            discount: 'Min. 65% Off',
            link: '/search/fashion'
        },
        {
            id: 5,
            image: '/images/watch.jpg',
            brand: 'GIVA',
            tagline: 'Shine Bright, Wear Beautiful',
            discount: 'Min. 20% Off',
            link: '/search/electronics'
        },
        {
            id: 6,
            image: '/images/shoes.jpg',
            brand: 'HRX',
            tagline: 'Move With Style',
            discount: 'Up to 70% Off',
            link: '/search/fashion'
        }
    ];

    return (
        <div style={{ marginBottom: '3rem' }}>
            {/* --- COUPON STRIP --- */}
            <div style={{
                background: 'linear-gradient(90deg, #fceabb 0%, #f8b500 100%)',
                padding: '10px',
                textAlign: 'center',
                marginBottom: '2rem',
                borderRadius: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <span>Available Now!</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '900' }}>Get 25% Off</span>
                <span style={{ border: '1px dashed #333', padding: '2px 8px' }}>Code: UrbanAuraSAVE</span>
            </div>

            {/* --- MAIN HERO SLIDER --- */}
            <div style={{ position: 'relative', width: '100%', height: '400px', overflow: 'hidden', marginBottom: '4rem', borderRadius: '0', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                {banners.map((banner, index) => (
                    <div
                        key={banner.id}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: index === current ? 1 : 0,
                            transition: 'opacity 1s ease-in-out',
                            backgroundImage: `url(${banner.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            paddingLeft: '5%'
                        }}
                    >
                        <div className="glass-card" style={{ padding: '2rem', maxWidth: '500px', backgroundColor: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'none' }}>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#333', textTransform: 'uppercase', letterSpacing: '2px' }}>{banner.title}</h2>
                            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#555' }}>{banner.subtitle}</p>
                            <Link to={banner.link} className='btn' style={{ fontSize: '1rem', padding: '0.8rem 2rem', backgroundColor: '#ff3f6c', color: 'white', border: 'none', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                Explore
                            </Link>
                        </div>
                    </div>
                ))}

                <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px' }}>
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            style={{
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                border: 'none',
                                backgroundColor: index === current ? '#ff3f6c' : '#ccc',
                                cursor: 'pointer'
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* --- RISING STARS SECTION --- */}
            <h2 style={{
                fontSize: '1.8rem',
                fontWeight: 'bold',
                letterSpacing: '0.1em',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                color: '#282c3f',
                paddingLeft: '1rem',
                borderLeft: '5px solid #ff3f6c'
            }}>
                Rising Stars
            </h2>

            <div style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '2rem',
                paddingBottom: '1rem',
                paddingLeft: '5px',
                scrollbarWidth: 'none', /* Firefox */
                msOverflowStyle: 'none' /* IE 10+ */
            }} className="no-scrollbar">

                {categories.map((item) => (
                    <Link to={item.link} key={item.id} style={{
                        flex: '0 0 auto',
                        width: '280px',
                        textDecoration: 'none',
                        color: 'inherit',
                        display: 'block'
                    }}>
                        <div style={{
                            position: 'relative',
                            height: '380px', /* Increased further */
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            transition: 'transform 0.2s',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            overflow: 'hidden'
                        }} className="hover:scale-105">

                            {/* Image Container */}
                            <div style={{ height: '60%', width: '100%', overflow: 'hidden' }}>
                                <img
                                    src={item.image}
                                    alt={item.brand}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>

                            {/* Info Footer */}
                            <div style={{
                                height: '40%',
                                padding: '1rem',
                                backgroundColor: '#fff5f7', /* Soft Pink Background */
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-around',
                                alignItems: 'center',
                                borderTop: 'none' /* Remove border */
                            }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0, color: '#282c3f' }}>{item.brand}</h3>
                                <p style={{ fontSize: '0.9rem', color: '#535766', margin: '0' }}>{item.tagline}</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#ff3f6c' }}>{item.discount}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            {/* Custom CSS for hiding scrollbar but allowing functionality */}
            <style>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hover\\:scale-105:hover {
                    transform: scale(1.03);
                }
            `}</style>
        </div>
    );
};

export default Hero;
