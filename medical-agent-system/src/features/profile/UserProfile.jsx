import { User, Calendar, Activity, FileText } from 'lucide-react';

const UserProfile = () => {
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            <div className="card glass" style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '3rem' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    fontWeight: '700',
                    boxShadow: '0 0 40px rgba(99, 102, 241, 0.4)'
                }}>
                    JD
                </div>
                <div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>John Doe</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <User size={18} /> Patient ID: #88392-AX
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button className="btn btn-primary">Edit Profile</button>
                        <button className="btn glass">Export Data</button>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Vitals</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Age</span>
                                <span style={{ fontWeight: '600' }}>34</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Blood Type</span>
                                <span style={{ fontWeight: '600' }}>O+</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Weight</span>
                                <span style={{ fontWeight: '600' }}>78 kg</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Height</span>
                                <span style={{ fontWeight: '600' }}>180 cm</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={20} color="var(--primary)" /> Medical History
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {[
                            { date: 'Oct 24, 2023', title: 'Viral Fever Checkup', type: 'Symptom Check', status: 'Resolved' },
                            { date: 'Sep 12, 2023', title: 'Annual Blood Work', type: 'Report Analysis', status: 'Normal' },
                            { date: 'Jun 05, 2023', title: 'Migraine Consultation', type: 'Symptom Check', status: 'Treated' }
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', outline: '4px solid rgba(99, 102, 241, 0.2)' }} />
                                    <div style={{ width: '2px', flex: 1, background: 'var(--border-subtle)', margin: '0.5rem 0' }} />
                                </div>
                                <div style={{ paddingBottom: '2rem' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{item.date}</p>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{item.title}</h4>
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>{item.type}</span>
                                        <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '4px' }}>{item.status}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
