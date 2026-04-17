import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone } from 'react-icons/fa';

const FloatingSocialIcons = () => {
    const socials = [
        {
            cls: 'fb',
            icon: <FaFacebook />,
            href: 'https://www.facebook.com/share/189ipCZsmZ/',
            label: 'Facebook',
        },
        {
            cls: 'ig',
            icon: <FaInstagram />,
            href: 'https://www.instagram.com/aadiyogi26_?igsh=bzhtdnM4eTQ0bG4=',
            label: 'Instagram',
        },
        {
            cls: 'wa',
            icon: <FaWhatsapp />,
            href: 'https://wa.me/919860752515',
            label: 'WhatsApp',
        },
        {
            cls: 'call',
            icon: <FaPhone />,
            href: 'tel:+919860752515',
            label: 'Call',
        },
    ];

    return (
        <div className="floating-social">
            {socials.map((s) => (
                <a
                    key={s.cls}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={s.cls}
                    data-label={s.label}
                    aria-label={s.label}
                >
                    {s.icon}
                </a>
            ))}
        </div>
    );
};

export default FloatingSocialIcons;
