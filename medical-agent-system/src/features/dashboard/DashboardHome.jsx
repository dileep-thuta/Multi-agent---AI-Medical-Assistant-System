import React from 'react';
import {
    Activity,
    Heart,
    Pill,
    ArrowRight,
    Sparkles,
    Clock,
    TrendingUp,
    AlertCircle,
    User
} from 'lucide-react';

const DashboardHome = ({ setActiveTab }) => {
    // Mock data for the dashboard summary
    const stats = [
        { label: 'Avg Heart Rate', value: '72', unit: 'BPM', icon: Heart, color: '#ef4444', trend: '-2%' },
        { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: Activity, color: '#6366f1', trend: 'Stable' },
        { label: 'Blood Sugar', value: '95', unit: 'mg/dL', icon: TrendingUp, color: '#10b981', trend: '+1%' },
    ];

    const upcomingMeds = [
        { name: 'Lisinopril', time: '08:00 AM', dosage: '10mg' },
        { name: 'Metformin', time: '09:00 AM', dosage: '500mg' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', maxWidth: '1200px', margin: '0 auto' }}>

            {/* Header / Hero Section */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 0'
            }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-1px', marginBottom: '0.5rem' }}>
                        Good morning, <span className="text-gradient">Agent</span>
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        Here is your health overview for today, Feb 5th.
                    </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                        <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>Clinic Status</p>
                        <p style={{ color: '#10b981', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end' }}>
                            <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }} /> Active
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {stats.map((stat, i) => (
                    <div key={i} className="card" style={{ padding: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                background: `${stat.color}15`,
                                borderRadius: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <stat.icon size={28} color={stat.color} />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{stat.label}</p>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                                    <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{stat.value}</h3>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.unit}</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: '600', color: stat.trend.includes('+') ? '#ef4444' : (stat.trend.includes('-') ? '#10b981' : 'var(--text-muted)') }}>
                            {stat.trend}
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '2rem' }}>

                {/* Left Column: AI & Vitals */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* AI Insights Card */}
                    <div className="card glass" style={{
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
                        border: '1px solid var(--border-highlight)',
                        padding: '2rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: '#a855f7', padding: '0.5rem', borderRadius: '8px' }}>
                                <Sparkles color="white" size={20} />
                            </div>
                            <h3 style={{ fontSize: '1.35rem', fontWeight: '700' }}>Personalized AI Insight</h3>
                        </div>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem', color: 'var(--text-main)' }}>
                            Based on your latest blood report and heart rate logs, your cardiovascular health is showing positive trends. We recommend continuing your 15-minute morning walks.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" onClick={() => setActiveTab('reports')}>View Detailed Report</button>
                            <button className="btn-ghost" style={{ background: 'rgba(255,255,255,0.05)' }}>Dismiss</button>
                        </div>
                    </div>

                    {/* Quick Access Area */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div
                            className="card"
                            onClick={() => setActiveTab('symptoms')}
                            style={{ cursor: 'pointer', padding: '1.5rem', border: '1px dashed var(--border-subtle)', background: 'transparent' }}
                        >
                            <div style={{ marginBottom: '1rem', color: 'var(--primary)' }}><Activity size={32} /></div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>New Diagnosis</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Start a symptom check session with MedAI.</p>
                        </div>
                        <div
                            className="card"
                            onClick={() => setActiveTab('vitals')}
                            style={{ cursor: 'pointer', padding: '1.5rem', border: '1px dashed var(--border-subtle)', background: 'transparent' }}
                        >
                            <div style={{ marginBottom: '1rem', color: '#ef4444' }}><Heart size={32} /></div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Log Vitals</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Capture your heart rate or blood sugar reading.</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Meds & Schedule */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Meds Summary */}
                    <div className="card" style={{ height: 'fit-content' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Schedule</h3>
                            <button
                                onClick={() => setActiveTab('medications')}
                                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                            >
                                View All <ArrowRight size={14} />
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {upcomingMeds.map((med, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-app)', borderRadius: '12px' }}>
                                    <div style={{ padding: '0.6rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                        <Pill size={20} color="var(--primary)" />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: '600', fontSize: '0.95rem' }}>{med.name} <span style={{ fontWeight: '400', color: 'var(--text-muted)', fontSize: '0.8rem' }}>• {med.dosage}</span></p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Clock size={12} /> {med.time}
                                        </p>
                                    </div>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', opacity: 0.5 }} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Health Tip */}
                    <div style={{
                        padding: '1.5rem',
                        background: 'rgba(16, 185, 129, 0.05)',
                        borderRadius: '16px',
                        border: '1px solid rgba(16, 185, 129, 0.1)',
                        display: 'flex',
                        gap: '1rem'
                    }}>
                        <AlertCircle color="#10b981" size={24} style={{ flexShrink: 0 }} />
                        <div>
                            <p style={{ fontWeight: '700', fontSize: '0.9rem', color: '#10b981', marginBottom: '0.25rem' }}>Daily Tip</p>
                            <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-muted)' }}>
                                Hydration is key. Drinking 500ml of water right after waking up can jumpstart your metabolism and improve cognitive focus.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DashboardHome;
