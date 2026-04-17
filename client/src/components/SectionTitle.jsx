/**
 * SectionTitle – reusable animated section heading with optional badge and description.
 */
const SectionTitle = ({ badge, title, highlight, description, center = true }) => {
    return (
        <div className={`section-title${center ? '' : ' text-left'}`}>
            {badge && <div className="badge" style={{ marginBottom: 16, display: 'inline-flex' }}>{badge}</div>}
            <h2>
                {title}{' '}
                {highlight && (
                    <span
                        style={{
                            background: 'var(--gradient-gold)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        {highlight}
                    </span>
                )}
            </h2>
            <div className={`gold-divider${center ? ' gold-divider-center' : ''}`} />
            {description && <p>{description}</p>}
        </div>
    );
};

export default SectionTitle;
