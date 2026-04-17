import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaLock, FaUser, FaEye, FaEyeSlash, FaShieldAlt } from 'react-icons/fa';
import { adminLogin } from '../services/api';

const AdminLogin = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await adminLogin(form);
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminUser', data.username);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--gradient-hero)',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
                width: 500, height: 500, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(200,150,42,0.07) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                    background: 'var(--gradient-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 24,
                    padding: '48px 40px',
                    width: '100%',
                    maxWidth: 420,
                    boxShadow: 'var(--shadow-hover), var(--shadow-gold)',
                    position: 'relative',
                    zIndex: 2,
                }}
            >
                {/* Icon */}
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{
                        width: 72, height: 72, borderRadius: '50%',
                        background: 'rgba(200,150,42,0.12)',
                        border: '2px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 20px',
                        boxShadow: 'var(--shadow-gold)',
                    }}>
                        <FaShieldAlt style={{ fontSize: '1.8rem', color: 'var(--primary)' }} />
                    </div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: 8, fontFamily: 'Playfair Display' }}>
                        Admin Panel
                    </h1>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Sign in with your admin credentials to continue.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="form-group">
                        <label htmlFor="username">
                            <FaUser style={{ marginRight: 6, color: 'var(--text-muted)' }} />
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            name="username"
                            placeholder="Enter admin username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            <FaLock style={{ marginRight: 6, color: 'var(--text-muted)' }} />
                            Password
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                id="password"
                                type={showPass ? 'text' : 'password'}
                                name="password"
                                placeholder="Enter admin password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                autoComplete="current-password"
                                style={{ paddingRight: 48, width: '100%' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass((v) => !v)}
                                style={{
                                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'var(--text-muted)', fontSize: '1rem',
                                }}
                                aria-label="Toggle password visibility"
                            >
                                {showPass ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div style={{
                            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                            borderRadius: 10, padding: '12px 16px',
                            color: '#f87171', fontSize: '0.88rem',
                            display: 'flex', alignItems: 'center', gap: 8,
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                        disabled={loading}
                    >
                        {loading ? (
                            <>Signing In... <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /></>
                        ) : (
                            <><FaShieldAlt /> Access Dashboard</>
                        )}
                    </button>
                </form>

                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 24 }}>
                    🔒 This area is restricted to authorized administrators only.
                </p>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
