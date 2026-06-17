import React from 'react';
import { BookOpen, Sparkles, Shield, Heart, ArrowRight } from 'lucide-react';

const HealthHub = () => {
    const articles = [
        { id: 1, title: 'Understanding Hypertension', category: 'Cardiology', color: '#ef4444', icon: Heart, readTime: '5 min' },
        { id: 2, title: 'Boosting Your Immune System', category: 'Wellness', color: '#10b981', icon: Shield, readTime: '4 min' },
        { id: 3, title: 'The Role of Sleep in Recovery', category: 'Mental Health', color: '#6366f1', icon: Sparkles, readTime: '6 min' },
    ];

    const aiTips = [
        "Your recent blood work shows slightly low Iron. Try incorporating more spinach and lentils into your diet.",
        "Based on your activity levels, increasing your daily water intake by 500ml could improve your energy patterns.",
        "Consider a short 10-minute meditation before bed to lower your resting heart rate."
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
                <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>Health Hub</h2>
                <p style={{ color: 'var(--text-muted)' }}>Explore AI-summarized medical knowledge and personalized wellness tips.</p>
            </div>

            <section>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                        <Sparkles color="#a855f7" size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Personalized AI Insights</h3>
                </div>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {aiTips.map((tip, i) => (
                        <div key={i} className="card glass" style={{ padding: '1.25rem', borderLeft: '4px solid #a855f7' }}>
                            <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{tip}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                        <BookOpen color="var(--primary)" size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Medical Awareness Library</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {articles.map((art) => (
                        <div key={art.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', cursor: 'pointer' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.75rem', background: `${art.color}15`, borderRadius: '10px' }}>
                                    <art.icon size={24} color={art.color} />
                                </div>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--bg-app)', padding: '0.4rem 0.75rem', borderRadius: '20px' }}>{art.readTime} read</span>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: art.color, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{art.category}</span>
                                <h4 style={{ fontSize: '1.2rem', marginTop: '0.5rem', fontWeight: '600' }}>{art.title}</h4>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '600', marginTop: 'auto' }}>
                                Read Article <ArrowRight size={16} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HealthHub;
