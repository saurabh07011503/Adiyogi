import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp,
    FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe
} from 'react-icons/fa';
import logo from '../assets/new_logo.png';

const Footer = () => {
    const [showLogo, setShowLogo] = useState(false);
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4, cursor: 'pointer' }} onClick={() => setShowLogo(true)}>
                            <img src={logo} alt="Adiyogi Logo" style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%', overflow: 'hidden' }} />
                            <div className="logo-text">
                                <span className="logo-main">Adiyogi</span>
                                <span className="logo-sub">Imports &amp; Exports</span>
                            </div>
                        </div>
                        <p>
                            Bridging global markets with integrity and excellence. Your trusted partner
                            for import, export, and domestic trade solutions.
                        </p>
                        <div className="footer-social">
                            {[
                                { href: 'https://wa.me/919860752515', icon: <FaWhatsapp />, label: 'WhatsApp' },
                                { href: 'https://https://www.facebook.com/share/189ipCZsmZ/', icon: <FaFacebook />, label: 'Facebook' },
                                { href: 'https://www.instagram.com/aadiyogi26_?igsh=bzhtdnM4eTQ0bG4=', icon: <FaInstagram />, label: 'Instagram' },
                                { href: 'tel:+919860752515', icon: <FaPhone />, label: 'Call Us' },
                            ].map((s) => (
                                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/about', label: 'About Us' },
                                { to: '/products', label: 'Products' },
                                { to: '/contact', label: 'Contact Us' },
                                { to: '/profile', label: 'Profile' },
                                { to: '/admin', label: 'Admin' },
                            ].map((l) => (
                                <li key={l.to}><Link to={l.to}> {l.label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-col">
                        <h4>Our Services</h4>
                        <ul>
                            {[
                                'Import Trading',
                                'Export Trading',
                                'Domestic Supply',
                                'Logistics Support',
                                'Customs Assistance',
                                'Market Consulting',
                            ].map((s) => (
                                <li key={s}><span style={{ color: 'var(--text-muted)' }}> {s}</span></li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col" style={{ maxWidth: 300 }}>
                        <h4>Contact</h4>
                        <div className="footer-contact-item">
                            <FaMapMarkerAlt className="icon" style={{ marginTop: 4 }} />
                            <a href="https://maps.google.com/?q=Shitole+Krushi+Udyog,+Mokashi+Complex,+Inamgaon,+Shirur,+Pune,+412211" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                                <span>Shitole Krushi Udyog, Mokashi Complex, Inamgaon, Shirur, Pune, 412211</span>
                            </a>
                        </div>
                        <div className="footer-contact-item">
                            <FaPhone className="icon" />
                            <a href="tel:+919860752515" style={{ color: 'inherit', textDecoration: 'none' }}>
                                <span>+91 9860752515</span>
                            </a>
                        </div>
                        <div className="footer-contact-item">
                            <FaEnvelope className="icon" />
                            <a href="mailto:aadiyogi2026@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                                <span>aadiyogi2026@gmail.com</span>
                            </a>
                        </div>
                        {/* <div className="footer-contact-item">
                            <FaGlobe className="icon" />
                            <span>www.adiyogiimports.com</span>
                        </div> */}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} <span>Adiyogi Imports &amp; Exports</span>. All rights reserved.</p>
                    <p>Designed with ❤️ for global trade excellence</p>
                </div>
            </div>

            {/* Logo Modal */}
            {showLogo && (
                <div
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out' }}
                    onClick={() => setShowLogo(false)}
                >
                    <img src={logo} alt="Adiyogi Logo Large" style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain', borderRadius: '50%' }} />
                </div>
            )}
        </footer>
    );
};

export default Footer;
