import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FaGlobe, FaShip, FaTruck, FaArrowRight, FaStar,
    FaBoxOpen, FaHandshake, FaCertificate, FaChartLine
} from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';

// ===== Animated Counter =====
const Counter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    let start = 0;
                    const duration = 2000;
                    const step = end / (duration / 16);
                    const timer = setInterval(() => {
                        start += step;
                        if (start >= end) { setCount(end); clearInterval(timer); }
                        else setCount(Math.floor(start));
                    }, 16);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const HIGHLIGHTS = [
    { icon: <FaShip />, title: 'Global Import', desc: 'Sourcing premium goods from international markets with seamless customs handling.' },
    { icon: <FaGlobe />, title: 'Export Excellence', desc: 'Connecting Indian products to global buyers with superior logistics and documentation.' },
    { icon: <FaTruck />, title: 'Domestic Trade', desc: 'Efficient distribution network across India ensuring timely delivery.' },
];

const STATS = [
    { value: 20, suffix: '+', label: 'Products Traded' },
    { value: 5, suffix: '+', label: 'Years Experience' },
    { value: 10, suffix: '+', label: 'Countries Served' },
    { value: 40, suffix: '+', label: 'Happy Clients' },
];

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProducts()
            .then((res) => setFeaturedProducts(res.data.slice(0, 6)))
            .catch(() => setFeaturedProducts([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            {/* ===== HERO ===== */}
            <section className="hero hero-bg">
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <div className="badge" style={{ marginBottom: 24 }}>
                            <FaStar style={{ color: 'var(--primary)' }} /> Trusted Since 2021
                        </div>
                        <h1>
                            Your Global
                            <br />
                            <span>Trade Partner</span>
                        </h1>
                        <p className="hero-desc">
                            ADIYOGI IMPORTS AND EXPORTS – bridging international markets with integrity,
                            expertise, and a commitment to excellence across import, export, and domestic trade.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/products" className="btn-primary">
                                Explore Products <FaArrowRight />
                            </Link>
                            <Link to="/contact" className="btn-outline">
                                Get In Touch
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="hero-stats">
                            {STATS.map((s) => (
                                <div key={s.label} className="hero-stat">
                                    <div className="stat-value">
                                        <Counter end={s.value} suffix={s.suffix} />
                                    </div>
                                    <div className="stat-label">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Decorative Globe Visual */}
                <div className="hero-visual">
                    <div className="hero-globe">
                        <span className="hero-globe-icon">🌏</span>
                    </div>
                </div>
            </section>

            {/* ===== HIGHLIGHTS ===== */}
            <section className="section" style={{ background: 'var(--bg-card)' }}>
                <div className="container">
                    <SectionTitle
                        badge="What We Do"
                        title="Our Core"
                        highlight="Business Areas"
                        description="Comprehensive trade solutions that connect markets worldwide."
                    />
                    <div className="grid-3">
                        {HIGHLIGHTS.map((h, i) => (
                            <motion.div
                                key={h.title}
                                className="card highlight-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                            >
                                <div className="icon-wrap">{h.icon}</div>
                                <h3>{h.title}</h3>
                                <p>{h.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURED PRODUCTS ===== */}
            <section className="section">
                <div className="container">
                    <SectionTitle
                        badge={<><FaBoxOpen /> Products</>}
                        title="Featured"
                        highlight="Products"
                        description="Browse our curated selection of import, export, and domestic trade goods."
                    />

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner" />
                            <p>Loading products...</p>
                        </div>
                    ) : featuredProducts.length > 0 ? (
                        <div className="grid-3">
                            {featuredProducts.map((product, i) => (
                                <motion.div
                                    key={product._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <div style={{ fontSize: '4rem', marginBottom: 16 }}>📦</div>
                            <p style={{ fontSize: '1.1rem', marginBottom: 24 }}>
                                No products yet. Add your first product!
                            </p>
                            <Link to="/products" className="btn-primary">
                                View All Products
                            </Link>
                        </div>
                    )}

                    {featuredProducts.length > 0 && (
                        <div style={{ textAlign: 'center', marginTop: 40 }}>
                            <Link to="/products" className="btn-primary">
                                View All Products <FaArrowRight />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* ===== WHY CHOOSE US ===== */}
            <section className="section" style={{ background: 'var(--bg-card)' }}>
                <div className="container">
                    <SectionTitle
                        badge="Why Adiyogi"
                        title="Trusted by"
                        highlight="40+ Clients"
                    />
                    <div className="grid-4">
                        {[
                            { icon: <FaHandshake />, title: 'Integrity', desc: 'Transparent dealings and honest partnerships.' },
                            { icon: <FaCertificate />, title: 'Certified', desc: 'All products meet international quality standards.' },
                            { icon: <FaChartLine />, title: 'Growth', desc: 'Helping clients expand into new markets globally.' },
                            { icon: <FaStar />, title: 'Excellence', desc: '15+ years of delivering outstanding trade services.' },
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                className="card highlight-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="icon-wrap" style={{ width: 56, height: 56, fontSize: '1.4rem' }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.88rem' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section
                className="section"
                style={{
                    background: 'linear-gradient(135deg, rgba(200,150,42,0.08) 0%, transparent 100%)',
                    borderTop: '1px solid var(--border)',
                }}
            >
                <div className="container" style={{ textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="badge" style={{ marginBottom: 20 }}>🚀 Start Today</div>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 16 }}>
                            Ready to Expand Your{' '}
                            <span
                                style={{
                                    background: 'var(--gradient-gold)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Trade Horizons?
                            </span>
                        </h2>
                        <p style={{ maxWidth: 520, margin: '0 auto 36px', fontSize: '1.1rem' }}>
                            Partner with Adiyogi Imports &amp; Exports and unlock global markets with confidence.
                        </p>
                        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/contact" className="btn-primary">
                                Contact Us Now <FaArrowRight />
                            </Link>
                            <Link to="/about" className="btn-outline">
                                Learn More About Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Home;
