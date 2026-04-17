import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
    FaGlobe, FaHome, FaInfoCircle, FaBoxOpen, FaEnvelope, FaUser
} from 'react-icons/fa';
import logo from '../assets/new_logo.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLogo, setShowLogo] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { to: '/', label: 'Home', icon: <FaHome /> },
        { to: '/about', label: 'About', icon: <FaInfoCircle /> },
        { to: '/products', label: 'Products', icon: <FaBoxOpen /> },
        { to: '/contact', label: 'Contact', icon: <FaEnvelope /> },
        { to: '/profile', label: 'Profile', icon: <FaUser /> },
    ];

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="navbar-inner">
                {/* Logo */}
                <NavLink to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
                    <img 
                        src={logo} 
                        alt="Adiyogi Logo" 
                        style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%', cursor: 'pointer', overflow: 'hidden' }}
                        onClick={(e) => { e.preventDefault(); setShowLogo(true); }}
                    />
                    <div className="logo-text">
                        <span className="logo-main">Adiyogi</span>
                        <span className="logo-sub">Imports &amp; Exports</span>
                    </div>
                </NavLink>

                {/* Desktop Links */}
                <ul className="navbar-links">
                    {navLinks.slice(0, 4).map((link) => (
                        <li key={link.to}>
                            <NavLink
                                to={link.to}
                                className={({ isActive }) => isActive ? 'active' : ''}
                                end={link.to === '/'}
                            >
                                {link.icon} {link.label}
                            </NavLink>
                        </li>
                    ))}
                    <li>
                        <NavLink
                            to="/profile"
                            className={({ isActive }) => `navbar-cta${isActive ? ' active' : ''}`}
                        >
                            <FaUser /> Profile
                        </NavLink>
                    </li>
                </ul>

                {/* Hamburger */}
                <div
                    className={`hamburger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {navLinks.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => isActive ? 'active' : ''}
                        end={link.to === '/'}
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.icon} {link.label}
                    </NavLink>
                ))}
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
        </nav>
    );
};

export default Navbar;
