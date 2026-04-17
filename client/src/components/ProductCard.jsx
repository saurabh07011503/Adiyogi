import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSearchPlus } from 'react-icons/fa';

/**
 * ProductCard – displays a single product with image, category badge, title, description.
 */
const CATEGORY_COLORS = {
    import: { bg: 'rgba(59,130,246,0.15)', color: '#60a5fa', label: 'Import' },
    export: { bg: 'rgba(16,185,129,0.15)', color: '#34d399', label: 'Export' },
    domestic: { bg: 'rgba(200,150,42,0.15)', color: '#e8b84b', label: 'Domestic' },
};

const ProductCard = ({ product }) => {
    const cat = CATEGORY_COLORS[product.category] || CATEGORY_COLORS.import;
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [isImageOpen, setIsImageOpen] = useState(false);

    const imgSrc = product.image || `https://source.unsplash.com/400x300/?trade,${product.title}`;

    return (
        <>
            <div className="product-card">
                <div className="product-card-img" onClick={() => setIsImageOpen(true)}>
                    <img
                        src={imgSrc}
                        alt={product.title}
                        loading="lazy"
                        onError={(e) => {
                            e.target.src = `https://placehold.co/400x300/111827/c8962a?text=${encodeURIComponent(product.title)}`;
                        }}
                    />
                    <div className="img-overlay">
                        <FaSearchPlus style={{ color: '#fff', fontSize: '2rem' }} />
                    </div>
                    <div className="product-card-badge">
                        <span
                            style={{
                                background: cat.bg,
                                color: cat.color,
                                padding: '4px 12px',
                                borderRadius: 40,
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                letterSpacing: '0.5px',
                                textTransform: 'uppercase',
                                border: `1px solid ${cat.color}40`,
                            }}
                        >
                            {cat.label}
                        </span>
                    </div>
                </div>
                <div className="product-card-body">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{product.title}</h3>
                    <p className="product-card-desc">
                        {product.description}
                    </p>
                    <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                        <button
                            className="btn-outline"
                            style={{ width: '100%', padding: '10px 16px', fontSize: '0.9rem', justifyContent: 'center' }}
                            onClick={() => setIsDetailsOpen(true)}
                        >
                            View More
                        </button>
                    </div>
                </div>
            </div>

            {/* DETAILS MODAL */}
            <AnimatePresence>
                {isDetailsOpen && (
                    <div style={{
                        position: 'fixed', inset: 0, zIndex: 99999,
                        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
                    }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            style={{
                                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                                borderRadius: 20, width: '100%', maxWidth: 700, maxHeight: '90vh',
                                display: 'flex', flexDirection: 'column', overflow: 'hidden',
                                boxShadow: 'var(--shadow-hover)',
                            }}
                        >
                            <div style={{ position: 'relative', height: 260, flexShrink: 0 }}>
                                <img src={imgSrc} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <button onClick={() => setIsDetailsOpen(false)} style={{
                                    position: 'absolute', top: 16, right: 16, width: 36, height: 36,
                                    background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                                    backdropFilter: 'blur(4px)', transition: 'background 0.2s'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.8)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                                >
                                    <FaTimes />
                                </button>
                            </div>
                            <div style={{ padding: '32px 36px', overflowY: 'auto' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                    <span style={{
                                        background: cat.bg, color: cat.color, padding: '4px 12px',
                                        borderRadius: 40, fontSize: '0.75rem', fontWeight: 700,
                                        textTransform: 'uppercase', border: `1px solid ${cat.color}40`,
                                    }}>
                                        {cat.label}
                                    </span>
                                </div>
                                <h2 style={{ fontSize: '2rem', marginBottom: 20 }}>{product.title}</h2>
                                <div style={{ width: 60, height: 3, background: 'var(--gradient-gold)', marginBottom: 24, borderRadius: 2 }} />

                                <p style={{ whiteSpace: 'pre-line', fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                                    {product.description}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* IMAGE LIGHTBOX MODAL */}
            <AnimatePresence>
                {isImageOpen && (
                    <div style={{
                        position: 'fixed', inset: 0, zIndex: 99999,
                        background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
                    }} onClick={() => setIsImageOpen(false)}>
                        <button style={{
                            position: 'absolute', top: 24, right: 24, width: 44, height: 44,
                            background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                            fontSize: '1.2rem', zIndex: 2, transition: 'background 0.2s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.8)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        >
                            <FaTimes />
                        </button>
                        <motion.img
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            src={imgSrc}
                            alt={product.title}
                            style={{ maxWidth: '100%', maxHeight: '90vh', objectFit: 'contain', borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ProductCard;
