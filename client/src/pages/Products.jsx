import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShip, FaGlobe, FaTruck, FaSearch, FaBoxOpen } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';
import productBg from '../assets/product3.png';

const TABS = [
    { key: 'all', label: 'All Products', icon: <FaBoxOpen /> },
    { key: 'import', label: 'Import', icon: <FaShip /> },
    { key: 'export', label: 'Export', icon: <FaGlobe /> },
    { key: 'domestic', label: 'Domestic', icon: <FaTruck /> },
];

const Products = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        setLoading(true);
        const cat = activeTab === 'all' ? '' : activeTab;
        getProducts(cat)
            .then((res) => setProducts(res.data))
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    }, [activeTab]);

    const filtered = products.filter(
        (p) =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            {/* Page Header */}
            <div className="page-header" style={{
                background: `linear-gradient(rgba(10, 15, 26, 0.4), rgba(10, 15, 26, 0.6)), url(${productBg}) center/cover no-repeat`
            }}>
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <div className="badge" style={{ marginBottom: 16 }}>📦 Our Catalog</div>
                        <h1>
                            Our{' '}
                            <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                Products
                            </span>
                        </h1>
                        <div className="gold-divider gold-divider-center" />
                        <p>Explore our wide range of import, export, and domestic trade products.</p>
                    </motion.div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* Search */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            background: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 50,
                            padding: '12px 24px',
                            width: '100%',
                            maxWidth: 440,
                        }}>
                            <FaSearch style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    outline: 'none',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.95rem',
                                    width: '100%',
                                    fontFamily: 'Inter, sans-serif',
                                }}
                            />
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="products-tabs">
                        {TABS.map((tab) => (
                            <button
                                key={tab.key}
                                className={`tab-btn${activeTab === tab.key ? ' active' : ''}`}
                                onClick={() => setActiveTab(tab.key)}
                            >
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Products Grid */}
                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner" />
                            <p>Loading products...</p>
                        </div>
                    ) : filtered.length > 0 ? (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                className="grid-3"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {filtered.map((product, i) => (
                                    <motion.div
                                        key={product._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.07 }}
                                    >
                                        <ProductCard product={product} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <div style={{ fontSize: '4rem', marginBottom: 16 }}>🔍</div>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                                {search ? `No products match "${search}"` : `No ${activeTab === 'all' ? '' : activeTab} products found yet.`}
                            </p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: 8 }}>
                                Products added via the admin API will appear here.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Products;
