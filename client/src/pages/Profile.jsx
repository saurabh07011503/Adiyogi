import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    FaBuilding, FaEnvelope, FaPhone, FaMapMarkerAlt,
    FaGlobe, FaCalendarAlt, FaIndustry, FaShieldAlt
} from 'react-icons/fa';
import { getProfile } from '../services/api';
import profileBg from '../assets/profile2.png';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProfile()
            .then((res) => setProfile(res.data))
            .catch(() => setProfile(null))
            .finally(() => setLoading(false));
    }, []);

    const details = profile
        ? [
            { icon: <FaBuilding />, label: 'Company Name', value: profile.name },
            { icon: <FaEnvelope />, label: 'Email', value: 'aadiyogi2026@gmail.com' },
            { icon: <FaPhone />, label: 'Phone', value: profile.phone },
            { icon: <FaMapMarkerAlt />, label: 'Address', value: profile.address },
            // { icon: <FaGlobe />, label: 'Website', value: profile.website },
            { icon: <FaCalendarAlt />, label: 'Established', value: 2021 },
            { icon: <FaIndustry />, label: 'Industry', value: 'Import / Export / Domestic Trade' },
            // { icon: <FaShieldAlt />, label: 'Account Type', value: profile.role?.charAt(0).toUpperCase() + profile.role?.slice(1) },
        ]
        : [];

    return (
        <>
            {/* Page Header */}
            <div className="page-header" style={{
                background: `linear-gradient(rgba(10, 15, 26, 0.4), rgba(10, 15, 26, 0.6)), url(${profileBg}) center/cover no-repeat`
            }}>
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <div className="badge" style={{ marginBottom: 16 }}>🏢 Company Profile</div>
                        <h1>
                            Our{' '}
                            <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                Profile
                            </span>
                        </h1>
                        <div className="gold-divider gold-divider-center" />
                        <p>Official company information and business profile for Adiyogi Imports and Exports.</p>
                    </motion.div>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: 860 }}>
                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner" />
                            <p>Loading profile...</p>
                        </div>
                    ) : profile ? (
                        <>
                            {/* Profile Header Card */}
                            <motion.div
                                className="profile-header-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="profile-avatar">🏭</div>
                                <h2>{profile.name}</h2>
                                <div className="badge" style={{ margin: '12px auto 16px', display: 'inline-flex' }}>
                                    ✅ Verified Business
                                </div>
                                <p style={{ maxWidth: 500, margin: '0 auto', lineHeight: 1.8 }}>
                                    {profile.bio}
                                </p>
                            </motion.div>

                            {/* Details Grid */}
                            <div className="profile-detail-grid">
                                {details.map((d, i) => (
                                    <motion.div
                                        key={d.label}
                                        className="profile-detail-item"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.07 }}
                                    >
                                        <div className="icon">{d.icon}</div>
                                        <div>
                                            <h5>{d.label}</h5>
                                            <p>{d.value}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Stats Row */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(4, 1fr)',
                                    gap: 16,
                                    marginTop: 20,
                                }}
                            >
                                {[
                                    {
                                        label: 'Countries', value: '10+'
                                    },
                                    { label: 'Products', value: '20+' },
                                    { label: 'Clients', value: '40+' },
                                    { label: 'Experience', value: '5+ Yrs' },
                                ].map((s) => (
                                    <div
                                        key={s.label}
                                        style={{
                                            background: 'var(--gradient-card)',
                                            border: '1px solid var(--border)',
                                            borderRadius: 16,
                                            padding: '20px 12px',
                                            textAlign: 'center',
                                        }}
                                    >
                                        <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-light)', fontFamily: 'Playfair Display' }}>
                                            {s.value}
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <div style={{ fontSize: '4rem', marginBottom: 16 }}>⚠️</div>
                            <p>Could not load profile. Please check server connection.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Profile;
