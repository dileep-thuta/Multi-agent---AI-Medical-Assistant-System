import { BookOpen, Heart, Thermometer, Brain, Zap, Shield } from 'lucide-react';

const DiseaseCard = ({ name, description, icon: Icon, color }) => (
    <div className="card glass" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <div style={{
            width: '48px',
            height: '48px',
            background: `rgba(${color}, 0.1)`,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: `rgb(${color})`
        }}>
            <Icon size={24} />
        </div>

        <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{description}</p>
        </div>

        <div style={{
            marginTop: 'auto',
            paddingTop: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: `rgb(${color})`,
            fontSize: '0.875rem',
            fontWeight: '500'
        }}>
            <BookOpen size={16} /> Learn More
        </div>

        {/* Decorative Glow */}
        <div style={{
            position: 'absolute',
            bottom: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            background: `rgb(${color})`,
            filter: 'blur(50px)',
            opacity: 0.1
        }} />
    </div>
);

const AwarenessHub = () => {
    const diseases = [
        {
            name: 'Cardiovascular Health',
            description: 'Understanding heart rhythms, blood pressure management, and preventing coronary artery disease.',
            icon: Heart,
            color: '239, 68, 68' // Red
        },
        {
            name: 'Viral Infections',
            description: 'Common flu strains, COVID-19 variants, and seasonal viral logic. Prevention and home care.',
            icon: Thermometer,
            color: '245, 158, 11' // Amber
        },
        {
            name: 'Neurology',
            description: 'Migraines, headaches, and focus-related disorders. Brain health optimization strategies.',
            icon: Brain,
            color: '168, 85, 247' // Purple
        },
        {
            name: 'Immune System',
            description: 'Boosting immunity through diet and lifestyle. Understanding autoimmune responses.',
            icon: Shield,
            color: '16, 185, 129' // Emerald
        },
        {
            name: 'Metabolic Health',
            description: 'Diabetes prevention, sugar regulation, and energy management for peak performance.',
            icon: Zap,
            color: '59, 130, 246' // Blue
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Health Awareness Hub</h2>
                <p style={{ color: 'var(--text-muted)' }}>Explore our curated library of medical knowledge and prevention tips.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {diseases.map((d, i) => (
                    <DiseaseCard key={i} {...d} />
                ))}
            </div>
        </div>
    );
};

export default AwarenessHub;
