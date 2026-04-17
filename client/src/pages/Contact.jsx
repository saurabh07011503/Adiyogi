import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe,
    FaClock, FaArrowRight, FaCheckCircle, FaTimesCircle
} from 'react-icons/fa';
import { submitContact } from '../services/api';
import contactBg from '../assets/contact2.jpg';

const CONTACT_INFO = [
    {
        icon: <FaMapMarkerAlt />,
        title: 'Office Address',
        value: 'Shitole Krushi Udyog, Mokashi Complex, Inamgaon, Shirur, Pune, 412211',

    },
    {
        icon: <FaPhone />,
        title: 'Phone Number',
        value: '+91 9860752515',
    },
    {
        icon: <FaEnvelope />,
        title: 'Email Address',
        value: 'aadiyogi2026@gmail.com',
    },
    {
        icon: <FaClock />,
        title: 'Business Hours',
        value: 'Mon – Sat: 9:00 AM – 6:00 PM IST',
    },
    // {
    //     icon: <FaGlobe />,
    //     title: 'Website',
    //     value: 'www.adiyogiimports.com',
    // },
];

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });
    const [status, setStatus] = useState(null); // 'success' | 'error' | 'loading'
    const [toast, setToast] = useState(null);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const showToast = (type, msg) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 4000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await submitContact(form);
            setStatus('success');
            setForm({ name: '', email: '', mobile: '', message: '' });
            showToast('success', '✅ Message sent! We\'ll reply within 24 hours.');
        } catch {
            setStatus('error');
            showToast('error', '❌ Something went wrong. Please try again.');
        }
    };

    return (
        <>
            {/* Page Header */}
            <div className="page-header" style={{
                background: `linear-gradient(rgba(10, 15, 26, 0.4), rgba(10, 15, 26, 0.6)), url(${contactBg}) center/cover no-repeat`
            }}>
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <div className="badge" style={{ marginBottom: 16 }}>📬 Get In Touch</div>
                        <h1>
                            Contact{' '}
                            <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                Us
                            </span>
                        </h1>
                        <div className="gold-divider gold-divider-center" />
                        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond promptly.</p>
                    </motion.div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>
                                Let's{' '}
                                <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                    Connect
                                </span>
                            </h2>
                            <div className="gold-divider" />
                            <p style={{ marginBottom: 36 }}>
                                Our team of trade experts is ready to assist you with any queries about imports,
                                exports, domestic trade, or any business enquiries.
                            </p>

                            {CONTACT_INFO.map((item) => (
                                <div key={item.title} className="contact-info-item">
                                    <div className="icon-circle">{item.icon}</div>
                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.value}</p>
                                    </div>
                                </div>
                            ))}

                            {/* Map Embed */}
                            <div style={{
                                marginTop: 32,
                                borderRadius: 16,
                                overflow: 'hidden',
                                border: '1px solid var(--border-subtle)',
                                height: 260,
                            }}>
                                <iframe
                                    title="Office Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.6611834152172!2d74.53461247496466!3d18.58930778251758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc33f432d651fe5%3A0x5be6b0a2a8a91e64!2sSHITOLE%20KRUSHI%20UDYOG!5e0!3m2!1sen!2sin!4v1774085679238!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: 4 }}>Send Us a Message</h3>
                                <p style={{ fontSize: '0.9rem', marginBottom: 8 }}>Fill in the form below and we'll get back to you within 24 hours.</p>

                                <div className="form-group">
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="your.email@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input
                                        id="mobile"
                                        type="tel"
                                        name="mobile"
                                        placeholder="+91 98765 43210"
                                        value={form.mobile}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell us about your requirements or inquiry..."
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary"
                                    style={{ width: '100%', justifyContent: 'center' }}
                                    disabled={status === 'loading'}
                                >
                                    {status === 'loading' ? (
                                        <>Sending... <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /></>
                                    ) : (
                                        <>Send Message <FaArrowRight /></>
                                    )}
                                </button>

                                {status === 'success' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--accent-green)', fontSize: '0.9rem', marginTop: 4 }}>
                                        <FaCheckCircle /> Message sent successfully!
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--accent-red)', fontSize: '0.9rem', marginTop: 4 }}>
                                        <FaTimesCircle /> Failed to send. Please try again.
                                    </div>
                                )}
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Toast Notification */}
            {toast && (
                <div className={`toast ${toast.type}`}>
                    <span>{toast.msg}</span>
                </div>
            )}
        </>
    );
};

export default Contact;
