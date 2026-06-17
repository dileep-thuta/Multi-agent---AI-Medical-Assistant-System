import React, { useState } from 'react';
import { Activity, Heart, Droplets, Thermometer, Plus, Trash2 } from 'lucide-react';

const VitalsTracker = () => {
    const [vitals, setVitals] = useState([
        { id: 1, type: 'Heart Rate', value: '72', unit: 'BPM', date: '2026-02-05', icon: Heart, color: '#ef4444' },
        { id: 2, type: 'Blood Pressure', value: '120/80', unit: 'mmHg', date: '2026-02-05', icon: Activity, color: '#6366f1' },
        { id: 3, type: 'Blood Sugar', value: '95', unit: 'mg/dL', date: '2026-02-05', icon: Droplets, color: '#10b981' },
    ]);

    const [showForm, setShowForm] = useState(false);
    const [newVital, setNewVital] = useState({ type: 'Heart Rate', value: '', unit: 'BPM' });

    const unitsMap = {
        'Heart Rate': 'BPM',
        'Blood Pressure': 'mmHg',
        'Blood Sugar': 'mg/dL',
        'Temperature': '°F',
        'Weight': 'kg'
    };

    const handleAddVital = (e) => {
        e.preventDefault();
        const vital = {
            id: Date.now(),
            ...newVital,
            date: new Date().toISOString().split('T')[0],
            icon: newVital.type === 'Heart Rate' ? Heart : (newVital.type === 'Blood Pressure' ? Activity : Droplets),
            color: newVital.type === 'Heart Rate' ? '#ef4444' : (newVital.type === 'Blood Pressure' ? '#6366f1' : '#10b981')
        };
        setVitals([vital, ...vitals]);
        setShowForm(false);
        setNewVital({ type: 'Heart Rate', value: '', unit: 'BPM' });
    };

    const deleteVital = (id) => {
        setVitals(vitals.filter(v => v.id !== id));
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>Vitals Tracker</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Monitor and log your key health identifiers over time.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> {showForm ? 'Cancel' : 'Add Reading'}
                </button>
            </div>

            {showForm && (
                <div className="card glass" style={{ animation: 'slideDown 0.3s ease' }}>
                    <form onSubmit={handleAddVital} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', alignItems: 'flex-end' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Vital Type</label>
                            <select
                                value={newVital.type}
                                onChange={(e) => setNewVital({ ...newVital, type: e.target.value, unit: unitsMap[e.target.value] })}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
                            >
                                <option>Heart Rate</option>
                                <option>Blood Pressure</option>
                                <option>Blood Sugar</option>
                                <option>Temperature</option>
                                <option>Weight</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Value</label>
                            <input
                                type="text"
                                placeholder="e.g. 72"
                                value={newVital.value}
                                onChange={(e) => setNewVital({ ...newVital, value: e.target.value })}
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)' }}
                            />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Unit</label>
                            <input
                                type="text"
                                value={newVital.unit}
                                readOnly
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-app)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ height: '45px' }}>Save Log</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {vitals.map((vital) => (
                    <div key={vital.id} className="card" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'transform 0.2s', cursor: 'default' }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            background: `${vital.color}15`,
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <vital.icon size={28} color={vital.color} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{vital.type}</h3>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>{vital.value}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{vital.unit}</span>
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Last logged: {vital.date}</p>
                        </div>
                        <button
                            onClick={() => deleteVital(vital.id)}
                            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%' }}
                            onMouseOver={(e) => e.currentTarget.style.color = '#ef4444'}
                            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="card glass" style={{ marginTop: '1rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: '600' }}>Weekly Health Trends</h3>
                <div style={{ height: '200px', width: '100%', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem 0' }}>
                    {[65, 78, 72, 85, 68, 74, 80].map((h, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{
                                width: '100%',
                                height: `${h}%`,
                                background: 'linear-gradient(to top, var(--primary), var(--secondary))',
                                borderRadius: '4px 4px 0 0',
                                opacity: 0.8,
                                transition: 'all 0.3s ease'
                            }} />
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VitalsTracker;
