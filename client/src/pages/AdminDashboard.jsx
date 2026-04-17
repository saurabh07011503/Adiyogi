import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaPlus, FaEdit, FaTrash, FaSignOutAlt, FaShieldAlt,
    FaBoxOpen, FaShip, FaGlobe, FaTruck, FaTimes, FaSave,
    FaSearch, FaExclamationTriangle
} from 'react-icons/fa';
import logo from '../assets/new_logo.png';
import {
    getProducts, createProduct, updateProduct, deleteProduct, getContacts, deleteContact
} from '../services/api';

// ------- Helpers -------
const CATEGORIES = [
    { key: 'import', label: 'Import', icon: <FaShip />, color: '#60a5fa' },
    { key: 'export', label: 'Export', icon: <FaGlobe />, color: '#34d399' },
    { key: 'domestic', label: 'Domestic', icon: <FaTruck />, color: '#e8b84b' },
];

const EMPTY_FORM = { title: '', description: '', image: '', category: 'import', imageFile: null };

// ------- Modal -------
const Modal = ({ show, onClose, title, children }) => {
    if (!show) return null;
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{
                    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                    borderRadius: 20, padding: '36px 32px', width: '100%', maxWidth: 520,
                    boxShadow: 'var(--shadow-hover)',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <h3 style={{ fontSize: '1.3rem', fontFamily: 'Playfair Display' }}>{title}</h3>
                    <button onClick={onClose} style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--text-muted)', fontSize: '1.2rem', transition: 'color 0.2s',
                    }} aria-label="Close">
                        <FaTimes />
                    </button>
                </div>
                {children}
            </motion.div>
        </div>
    );
};

// ------- Delete Confirm Modal -------
const DeleteModal = ({ show, product, onConfirm, onCancel, loading }) => (
    <Modal show={show} onClose={onCancel} title="Confirm Delete">
        {product && (
            <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}><FaExclamationTriangle style={{ color: '#f59e0b' }} /></div>
                <p style={{ marginBottom: 8, color: 'var(--text-primary)' }}>
                    Are you sure you want to delete:
                </p>
                <p style={{
                    fontWeight: 700, color: 'var(--primary-light)',
                    fontSize: '1.1rem', marginBottom: 28,
                    fontFamily: 'Playfair Display',
                }}>
                    "{product.title}"
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                    <button className="btn-outline" onClick={onCancel} style={{ minWidth: 110 }}>Cancel</button>
                    <button
                        onClick={onConfirm} disabled={loading}
                        style={{
                            background: 'rgba(239,68,68,0.85)', color: '#fff', border: 'none',
                            padding: '13px 28px', borderRadius: 40, cursor: 'pointer',
                            fontWeight: 700, fontSize: '0.95rem', minWidth: 110,
                            fontFamily: 'Inter', transition: 'all 0.2s',
                        }}
                    >
                        {loading ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        )}
    </Modal>
);

// ------- Product Form -------
const ProductForm = ({ form, setForm, onSubmit, loading, isEdit }) => {
    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    return (
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
                <label>Product Title *</label>
                <input
                    type="text" name="title"
                    placeholder="e.g. Premium Basmati Rice"
                    value={form.title} onChange={handleChange} required
                />
            </div>

            <div className="form-group">
                <label>Description *</label>
                <textarea
                    name="description" rows={3}
                    placeholder="Brief description of the product..."
                    value={form.description} onChange={handleChange} required
                />
            </div>

            <div className="form-group">
                <label>Product Image Upload</label>
                <input
                    type="file" name="imageFile" accept="image/*"
                    onChange={(e) => setForm(prev => ({ ...prev, imageFile: e.target.files[0] }))}
                    style={{
                        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                        borderRadius: 10, color: 'var(--text-primary)', fontFamily: 'Inter',
                        padding: '10px 14px', width: '100%'
                    }}
                />
            </div>

            <div style={{ textAlign: "center", fontStyle: "italic", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                -- OR --
            </div>

            <div className="form-group">
                <label>Image URL (if not uploading)</label>
                <input
                    type="url" name="image"
                    placeholder="https://example.com/image.jpg (optional)"
                    value={form.image} onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Category *</label>
                <select
                    name="category" value={form.category} onChange={handleChange}
                    style={{
                        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                        borderRadius: 10, color: 'var(--text-primary)', fontFamily: 'Inter',
                        fontSize: '0.95rem', padding: '14px 18px', outline: 'none',
                        transition: 'border-color 0.2s', cursor: 'pointer',
                    }}
                    required
                >
                    {CATEGORIES.map((c) => (
                        <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                </select>
            </div>

            <button
                type="submit" className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={loading}
            >
                {loading
                    ? 'Saving...'
                    : <><FaSave /> {isEdit ? 'Update Product' : 'Add Product'}</>
                }
            </button>
        </form>
    );
};

// ============ MAIN ADMIN DASHBOARD ============
const AdminDashboard = () => {
    const navigate = useNavigate();
    const adminUser = localStorage.getItem('adminUser') || 'Admin';

    const [products, setProducts] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');
    const [mainSection, setMainSection] = useState('products'); // 'products' or 'contacts'
    const [search, setSearch] = useState('');
    const [contactSort, setContactSort] = useState('newest');
    const [toast, setToast] = useState(null);

    // Modals
    const [showAdd, setShowAdd] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Forms
    const [addForm, setAddForm] = useState(EMPTY_FORM);
    const [editForm, setEditForm] = useState(EMPTY_FORM);
    const [formLoading, setFormLoading] = useState(false);

    // ---- Helpers ----
    const showToast = (type, msg) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 3500);
    };

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await getProducts();
            setProducts(data);
        } catch {
            showToast('error', '❌ Failed to load products.');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchContacts = useCallback(async () => {
        try {
            const { data } = await getContacts();
            setContacts(data);
        } catch {
            showToast('error', '❌ Failed to load contacts.');
        }
    }, []);

    useEffect(() => { fetchProducts(); fetchContacts(); }, [fetchProducts, fetchContacts]);

    // Filter products
    useEffect(() => {
        let list = activeTab === 'all' ? products : products.filter((p) => p.category === activeTab);
        if (search.trim()) {
            const q = search.toLowerCase();
            list = list.filter((p) =>
                p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
            );
        }
        setFiltered(list);
    }, [products, activeTab, search]);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            navigate('/');
        }
    };

    // ---- CRUD ----
    const handleAdd = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            let payload = addForm;
            if (addForm.imageFile) {
                payload = new FormData();
                Object.keys(addForm).forEach(key => {
                    if (key !== 'imageFile' || addForm[key]) {
                        payload.append(key, addForm[key]);
                    }
                });
            }
            await createProduct(payload);
            setShowAdd(false);
            setAddForm(EMPTY_FORM);
            await fetchProducts();
            showToast('success', '✅ Product added successfully!');
        } catch {
            showToast('error', '❌ Failed to add product.');
        } finally {
            setFormLoading(false);
        }
    };

    const openEdit = (product) => {
        setSelectedProduct(product);
        setEditForm({
            title: product.title,
            description: product.description,
            image: product.image || '',
            category: product.category,
            imageFile: null,
        });
        setShowEdit(true);
    };

    const handleEdit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            let payload = editForm;
            if (editForm.imageFile) {
                payload = new FormData();
                Object.keys(editForm).forEach(key => {
                    if (key !== 'imageFile' || editForm[key]) {
                        payload.append(key, editForm[key]);
                    }
                });
            }
            await updateProduct(selectedProduct._id, payload);
            setShowEdit(false);
            setSelectedProduct(null);
            await fetchProducts();
            showToast('success', '✅ Product updated successfully!');
        } catch {
            showToast('error', '❌ Failed to update product.');
        } finally {
            setFormLoading(false);
        }
    };

    const openDelete = (product) => {
        setSelectedProduct(product);
        setShowDelete(true);
    };

    const handleDelete = async () => {
        setFormLoading(true);
        try {
            await deleteProduct(selectedProduct._id);
            setShowDelete(false);
            setSelectedProduct(null);
            await fetchProducts();
            showToast('success', '🗑️ Product deleted successfully!');
        } catch {
            showToast('error', '❌ Failed to delete product.');
        } finally {
            setFormLoading(false);
        }
    };

    const handleContactDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this contact inquiry?")) {
            setFormLoading(true);
            try {
                await deleteContact(id);
                await fetchContacts();
                showToast('success', '🗑️ Contact deleted successfully!');
            } catch {
                showToast('error', '❌ Failed to delete contact.');
            } finally {
                setFormLoading(false);
            }
        }
    };

    // ---- Stats ----
    const stats = {
        total: products.length,
        import: products.filter((p) => p.category === 'import').length,
        export: products.filter((p) => p.category === 'export').length,
        domestic: products.filter((p) => p.category === 'domestic').length,
    };

    const TABS = [
        { key: 'all', label: `All (${stats.total})`, icon: <FaBoxOpen /> },
        { key: 'import', label: `Import (${stats.import})`, icon: <FaShip />, color: '#60a5fa' },
        { key: 'export', label: `Export (${stats.export})`, icon: <FaGlobe />, color: '#34d399' },
        { key: 'domestic', label: `Domestic (${stats.domestic})`, icon: <FaTruck />, color: '#e8b84b' },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', paddingTop: 80 }}>
            {/* Top Bar */}
            <div style={{
                background: 'rgba(10,15,26,0.95)', backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border)', padding: '0 24px',
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
                height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <img src={logo} alt="Adiyogi Logo" style={{ width: 40, height: 40, objectFit: 'contain', borderRadius: '50%' }} />
                    <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            Admin Dashboard
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Adiyogi Imports &amp; Exports
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ display: 'flex', gap: 8, marginRight: 24 }}>
                        <button
                            onClick={() => setMainSection('products')}
                            style={{
                                background: mainSection === 'products' ? 'rgba(200,150,42,0.15)' : 'transparent',
                                color: mainSection === 'products' ? 'var(--primary-light)' : 'var(--text-muted)',
                                border: 'none', padding: '8px 16px', borderRadius: 40, cursor: 'pointer',
                                fontWeight: 600, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 8
                            }}
                        >
                            <FaBoxOpen /> Products
                        </button>
                        <button
                            onClick={() => setMainSection('contacts')}
                            style={{
                                background: mainSection === 'contacts' ? 'rgba(200,150,42,0.15)' : 'transparent',
                                color: mainSection === 'contacts' ? 'var(--primary-light)' : 'var(--text-muted)',
                                border: 'none', padding: '8px 16px', borderRadius: 40, cursor: 'pointer',
                                fontWeight: 600, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 8
                            }}
                        >
                            <FaGlobe /> Contacts
                        </button>
                    </div>

                    <div style={{
                        background: 'rgba(200,150,42,0.1)', border: '1px solid var(--border)',
                        borderRadius: 40, padding: '6px 14px',
                        display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                        <FaShieldAlt style={{ color: 'var(--primary)', fontSize: '0.85rem' }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                            {adminUser}
                        </span>
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            background: 'rgba(239,68,68,0.1)', color: '#f87171',
                            border: '1px solid rgba(239,68,68,0.2)',
                            borderRadius: 40, padding: '8px 18px',
                            cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
                            fontFamily: 'Inter', transition: 'all 0.2s',
                        }}
                    >
                        <FaSignOutAlt /> Logout
                    </button>
                </div>
            </div>

            <div className="container" style={{ padding: '36px 24px' }}>
                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 32 }}>
                    {[
                        { label: 'Total Products', value: stats.total, color: 'var(--primary)' },
                        { label: 'Import Products', value: stats.import, color: '#60a5fa' },
                        { label: 'Export Products', value: stats.export, color: '#34d399' },
                        { label: 'Domestic Products', value: stats.domestic, color: '#e8b84b' },
                    ].map((s) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                background: 'var(--gradient-card)', border: '1px solid var(--border-subtle)',
                                borderRadius: 16, padding: '22px 20px',
                                borderTop: `3px solid ${s.color}`,
                            }}
                        >
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: s.color, fontFamily: 'Playfair Display' }}>
                                {s.value}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: 1 }}>
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {mainSection === 'products' ? (
                    <>
                        {/* Toolbar */}
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            gap: 16, marginBottom: 24, flexWrap: 'wrap',
                        }}>
                            <h2 style={{ fontSize: '1.5rem' }}>Product Management</h2>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                                {/* Search */}
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                                    borderRadius: 40, padding: '10px 18px',
                                }}>
                                    <FaSearch style={{ color: 'var(--text-muted)' }} />
                                    <input
                                        type="text" placeholder="Search products..."
                                        value={search} onChange={(e) => setSearch(e.target.value)}
                                        style={{
                                            background: 'transparent', border: 'none', outline: 'none',
                                            color: 'var(--text-primary)', fontSize: '0.9rem',
                                            fontFamily: 'Inter', width: 180,
                                        }}
                                    />
                                </div>
                                {/* Add Button */}
                                <button
                                    className="btn-primary"
                                    onClick={() => { setAddForm(EMPTY_FORM); setShowAdd(true); }}
                                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                                >
                                    <FaPlus /> Add Product
                                </button>
                            </div>
                        </div>

                        {/* Category Tabs */}
                        <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
                            {TABS.map((t) => (
                                <button
                                    key={t.key}
                                    className={`tab-btn${activeTab === t.key ? ' active' : ''}`}
                                    onClick={() => setActiveTab(t.key)}
                                    style={{ fontSize: '0.85rem', padding: '10px 20px' }}
                                >
                                    {t.icon} {t.label}
                                </button>
                            ))}
                        </div>

                        {/* Products Table */}
                        {loading ? (
                            <div className="loading-container">
                                <div className="spinner" />
                                <p>Loading products...</p>
                            </div>
                        ) : filtered.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                                <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>📦</div>
                                <p style={{ fontSize: '1.1rem' }}>No products found. Click "Add Product" to create one.</p>
                            </div>
                        ) : (
                            <div style={{
                                background: 'var(--gradient-card)', border: '1px solid var(--border-subtle)',
                                borderRadius: 16, overflow: 'hidden',
                            }}>
                                {/* Table Header */}
                                <div style={{
                                    display: 'grid', gridTemplateColumns: '60px 1fr 2fr 120px 100px',
                                    gap: 0, background: 'var(--bg-elevated)',
                                    borderBottom: '1px solid var(--border-subtle)',
                                    padding: '14px 20px',
                                }}>
                                    {['#', 'Title', 'Description', 'Category', 'Actions'].map((h) => (
                                        <div key={h} style={{
                                            fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)',
                                            textTransform: 'uppercase', letterSpacing: 1,
                                        }}>
                                            {h}
                                        </div>
                                    ))}
                                </div>

                                {/* Table Rows */}
                                <AnimatePresence>
                                    {filtered.map((product, i) => {
                                        const cat = CATEGORIES.find((c) => c.key === product.category);
                                        return (
                                            <motion.div
                                                key={product._id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ delay: i * 0.03 }}
                                                style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: '60px 1fr 2fr 120px 100px',
                                                    gap: 0, padding: '16px 20px', alignItems: 'center',
                                                    borderBottom: '1px solid var(--border-subtle)',
                                                    transition: 'background 0.2s',
                                                }}
                                                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(200,150,42,0.04)')}
                                                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                                            >
                                                {/* # */}
                                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                                    {i + 1}
                                                </div>

                                                {/* Title */}
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                    <img
                                                        src={product.image || `https://placehold.co/40x40/111827/c8962a?text=${product.title[0]}`}
                                                        alt={product.title}
                                                        style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                                                        onError={(e) => {
                                                            e.target.src = `https://placehold.co/40x40/111827/c8962a?text=${product.title[0]}`;
                                                        }}
                                                    />
                                                    <span style={{ fontSize: '0.93rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                        {product.title}
                                                    </span>
                                                </div>

                                                {/* Description */}
                                                <div style={{
                                                    fontSize: '0.83rem', color: 'var(--text-muted)',
                                                    overflow: 'hidden', textOverflow: 'ellipsis',
                                                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                                                    paddingRight: 12,
                                                }}>
                                                    {product.description}
                                                </div>

                                                {/* Category */}
                                                <div>
                                                    <span style={{
                                                        background: `${cat?.color}18`,
                                                        color: cat?.color,
                                                        padding: '4px 12px', borderRadius: 40,
                                                        fontSize: '0.75rem', fontWeight: 700,
                                                        textTransform: 'uppercase', letterSpacing: 0.5,
                                                        border: `1px solid ${cat?.color}30`,
                                                    }}>
                                                        {cat?.label || product.category}
                                                    </span>
                                                </div>

                                                {/* Actions */}
                                                <div style={{ display: 'flex', gap: 8 }}>
                                                    <button
                                                        onClick={() => openEdit(product)}
                                                        title="Edit product"
                                                        style={{
                                                            width: 34, height: 34, borderRadius: 8,
                                                            background: 'rgba(59,130,246,0.1)',
                                                            border: '1px solid rgba(59,130,246,0.2)',
                                                            color: '#60a5fa', cursor: 'pointer',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            fontSize: '0.85rem', transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => openDelete(product)}
                                                        title="Delete product"
                                                        style={{
                                                            width: 34, height: 34, borderRadius: 8,
                                                            background: 'rgba(239,68,68,0.1)',
                                                            border: '1px solid rgba(239,68,68,0.2)',
                                                            color: '#f87171', cursor: 'pointer',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            fontSize: '0.85rem', transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </AnimatePresence>
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            gap: 16, marginBottom: 24, flexWrap: 'wrap',
                        }}>
                            <h2 style={{ fontSize: '1.5rem' }}>Contact Inquiries</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sort by:</span>
                                <select
                                    value={contactSort}
                                    onChange={(e) => setContactSort(e.target.value)}
                                    style={{
                                        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                                        borderRadius: 8, color: 'var(--text-primary)', padding: '6px 12px',
                                        outline: 'none', cursor: 'pointer', fontSize: '0.85rem'
                                    }}
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                    <option value="name-asc">Name (A-Z)</option>
                                    <option value="name-desc">Name (Z-A)</option>
                                </select>
                            </div>
                        </div>
                        {contacts.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                                <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>📬</div>
                                <p style={{ fontSize: '1.1rem' }}>No contact inquiries found.</p>
                            </div>
                        ) : (
                            <div style={{
                                background: 'var(--gradient-card)', border: '1px solid var(--border-subtle)',
                                borderRadius: 16, overflow: 'hidden',
                            }}>
                                {/* Table Header */}
                                <div style={{
                                    display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1.2fr 2.5fr 0.8fr 60px',
                                    gap: 6, background: 'var(--bg-elevated)',
                                    borderBottom: '1px solid var(--border-subtle)',
                                    padding: '14px 20px',
                                }}>
                                    {['Name', 'Email', 'Mobile', 'Message', 'Date', 'Acts'].map((h) => (
                                        <div key={h} style={{
                                            fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)',
                                            textTransform: 'uppercase', letterSpacing: 1,
                                        }}>
                                            {h}
                                        </div>
                                    ))}
                                </div>

                                {/* Table Rows */}
                                <AnimatePresence>
                                    {[...contacts].sort((a, b) => {
                                        if (contactSort === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
                                        if (contactSort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
                                        if (contactSort === 'name-asc') return a.name.localeCompare(b.name);
                                        if (contactSort === 'name-desc') return b.name.localeCompare(a.name);
                                        return 0;
                                    }).map((contact, i) => (
                                        <motion.div
                                            key={contact._id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            style={{
                                                display: 'grid',
                                                gridTemplateColumns: '1.5fr 1.5fr 1.2fr 2.5fr 0.8fr 60px',
                                                gap: 6, padding: '16px 20px', alignItems: 'start',
                                                borderBottom: '1px solid var(--border-subtle)',
                                                transition: 'background 0.2s',
                                            }}
                                            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(200,150,42,0.04)')}
                                            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                                        >
                                            <div style={{ fontSize: '0.93rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                {contact.name}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                                <a href={`mailto:${contact.email}`} style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>
                                                    {contact.email}
                                                </a>
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                                                {contact.mobile || 'N/A'}
                                            </div>
                                            <div style={{
                                                fontSize: '0.83rem', color: 'var(--text-muted)', paddingRight: 12,
                                                whiteSpace: 'pre-wrap',
                                            }}>
                                                {contact.message}
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                {new Date(contact.createdAt).toLocaleDateString()}
                                            </div>
                                            <button
                                                onClick={() => handleContactDelete(contact._id)}
                                                disabled={formLoading}
                                                title="Delete Contact"
                                                style={{
                                                    width: 32, height: 32, borderRadius: 8,
                                                    background: 'rgba(239,68,68,0.05)',
                                                    border: '1px solid rgba(239,68,68,0.2)',
                                                    color: '#f87171', cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    fontSize: '0.85rem', transition: 'all 0.2s', marginTop: -2
                                                }}
                                            >
                                                <FaTrash />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* ===== MODALS ===== */}
            <AnimatePresence>
                <Modal show={showAdd} onClose={() => setShowAdd(false)} title="Add New Product">
                    <ProductForm
                        form={addForm} setForm={setAddForm}
                        onSubmit={handleAdd} loading={formLoading} isEdit={false}
                    />
                </Modal>

                <Modal show={showEdit} onClose={() => setShowEdit(false)} title="Edit Product">
                    <ProductForm
                        form={editForm} setForm={setEditForm}
                        onSubmit={handleEdit} loading={formLoading} isEdit
                    />
                </Modal>

                <DeleteModal
                    show={showDelete} product={selectedProduct}
                    onConfirm={handleDelete} onCancel={() => setShowDelete(false)}
                    loading={formLoading}
                />
            </AnimatePresence>

            {/* Toast */}
            {toast && (
                <div className={`toast ${toast.type}`}>
                    <span>{toast.msg}</span>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
