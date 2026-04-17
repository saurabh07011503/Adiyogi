import { motion } from 'framer-motion';
import { FaBullseye, FaEye, FaGlobe, FaAward, FaUsers, FaCheckCircle, FaLeaf, FaHandshake } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import aboutBg from '../assets/about.jpg';

const VALUES = [
    { icon: '🤝', title: 'Integrity', desc: 'We operate with complete transparency and honesty in every business interaction.' },
    { icon: '🌍', title: 'Global Reach', desc: 'Our network spans over 10 countries, enabling seamless international trade.' },
    { icon: '⭐', title: 'Quality', desc: 'Every product meets stringent quality standards before reaching our clients.' },
    { icon: '🚀', title: 'Innovation', desc: 'Adopting modern trade technologies to stay ahead in competitive markets.' },
    { icon: '♻️', title: 'Sustainability', desc: 'Committed to eco-friendly trade practices for a better tomorrow.' },
    { icon: '🏆', title: 'Excellence', desc: 'Delivering outstanding results that exceed our clients\' expectations.' },
];

const WHY_US = [
    { title: '5+ Years of Industry Experience', desc: 'Proven track record in global and domestic trade.' },
    { title: 'Wide Product Portfolio', desc: '20+ products across multiple categories and industries.' },
    { title: 'Reliable Logistics Network', desc: 'End-to-end supply chain management across India and internationally.' },
    { title: 'Competitive Pricing', desc: 'Best rates through strong supplier and buyer relationships.' },
    { title: 'Regulatory Compliance', desc: 'Full customs and documentation expertise for hassle-free trade.' },
    { title: 'Dedicated Support', desc: '24/7 customer support for all your trade queries and concerns.' },
];

const About = () => {
    return (
        <>
            {/* Page Header */}
            {/* <div className="page-header">
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <div className="badge" style={{ marginBottom: 16 }}>🏢 Our Story</div>
                        <h1>About <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Adiyogi</span></h1>
                        <div className="gold-divider gold-divider-center" />
                        <p>Empowering global trade with passion, precision, and partnership since 2010.</p>
                    </motion.div>
                </div>
            </div> */}



            <div
                className="page-header"
                style={{
                    backgroundImage: `linear-gradient(rgba(10, 15, 26, 0.4), rgba(10, 15, 26, 0.6)), url(${aboutBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    position: "relative",
                    color: "#fff"
                }}
            >
                {/* /> */}

                <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="badge" style={{ marginBottom: 16 }}>
                            🏢 Our Story
                        </div>

                        <h1>
                            About{" "}
                            <span
                                style={{
                                    background: "var(--gradient-gold)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text"
                                }}
                            >
                                Adiyogi
                            </span>
                        </h1>

                        <div className="gold-divider gold-divider-center" />

                        <p>
                            Empowering global trade with passion, precision, and partnership since
                            2021.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Introduction */}
            <section className="section">
                <div className="container">
                    <div className="about-intro-grid">
                        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <div className="badge" style={{ marginBottom: 16 }}>📖 Our Journey</div>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: 20 }}>
                                A Decade of{' '}
                                <span style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                    Trade Excellence
                                </span>
                            </h2>
                            <div className="gold-divider" />
                            <p style={{ marginBottom: 20 }}>
                                Founded in 2021, <strong style={{ color: 'var(--text-primary)' }}>Adiyogi Imports and Exports</strong> has grown into one of India's
                                most trusted trade companies, facilitating commerce between domestic and international markets with
                                unmatched reliability and expertise.
                            </p>
                            <p style={{ marginBottom: 24 }}>
                                Our experienced team navigates complex trade regulations, logistics, and market dynamics to deliver
                                seamless end-to-end solutions for businesses of all sizes — from emerging start-ups to established enterprises.
                            </p>
                            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                                {[
                                    { value: '5+', label: 'Years Experience' },
                                    { value: '10+', label: 'Countries' },
                                    { value: '40+', label: 'Clients' },
                                ].map((s) => (
                                    <div key={s.label} style={{
                                        background: 'rgba(200,150,42,0.08)',
                                        border: '1px solid var(--border)',
                                        borderRadius: 12,
                                        padding: '14px 20px',
                                        textAlign: 'center',
                                    }}>
                                        <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-light)', fontFamily: 'Playfair Display' }}>{s.value}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            {/* Mission + Vision cards */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                                <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                                        <FaBullseye style={{ color: 'var(--primary)', fontSize: '1.4rem' }} />
                                        <h3 style={{ fontSize: '1.2rem' }}>Our Mission</h3>
                                    </div>
                                    <p>
                                        To facilitate seamless international and domestic trade by offering reliable, cost-effective,
                                        and quality-driven import/export solutions that empower our clients to grow globally.
                                    </p>
                                </div>
                                <div className="card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                                        <FaEye style={{ color: 'var(--accent-blue)', fontSize: '1.4rem' }} />
                                        <h3 style={{ fontSize: '1.2rem' }}>Our Vision</h3>
                                    </div>
                                    <p>
                                        To become India's one of most trusted and innovative trade partner, recognized globally for integrity,
                                        sustainability, and transformative trade services across diverse markets.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section" style={{ background: 'var(--bg-card)' }}>
                <div className="container">
                    <SectionTitle badge="💎 Core Values" title="What We" highlight="Stand For" description="The principles that guide every decision and trade relationship we build." />
                    <div className="about-values-grid">
                        {VALUES.map((v, i) => (
                            <motion.div
                                key={v.title}
                                className="card value-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className="icon">{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p style={{ fontSize: '0.9rem' }}>{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section">
                <div className="container">
                    <SectionTitle badge="🏆 Why Adiyogi" title="Why Choose" highlight="Us?" description="Discover the advantages that make us the preferred trade partner for 40+ clients." />
                    <div className="why-us-grid">
                        {WHY_US.map((item, i) => (
                            <motion.div
                                key={item.title}
                                className="card why-us-item"
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <div className="check"><FaCheckCircle /></div>
                                <div>
                                    <h4>{item.title}</h4>
                                    <p style={{ fontSize: '0.88rem', margin: 0 }}>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
