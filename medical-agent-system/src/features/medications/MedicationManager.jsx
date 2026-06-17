import React, { useState } from 'react';
import { Pill, Plus, Check, Clock, AlertCircle } from 'lucide-react';

const MedicationManager = () => {
    const [meds, setMeds] = useState([
        { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', time: '08:00 AM', taken: true },
        { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', time: '09:00 AM', taken: false },
        { id: 3, name: 'Atorvastatin', dosage: '20mg', frequency: 'At bedtime', time: '10:00 PM', taken: false },
    ]);

    const toggleTaken = (id) => {
        setMeds(meds.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>Medication Manager</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Keep track of your daily prescriptions and adherence.</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> Add Medication
                </button>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {meds.map((med) => (
                    <div key={med.id} className={`card ${med.taken ? 'glass' : ''}`} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1.25rem 1.5rem',
                        borderLeft: med.taken ? '4px solid #10b981' : '4px solid var(--border-subtle)',
                        opacity: med.taken ? 0.7 : 1,
                        transition: 'all 0.3s ease'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{
                                padding: '0.75rem',
                                background: med.taken ? 'rgba(16, 185, 129, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                                borderRadius: '10px'
                            }}>
                                <Pill size={24} color={med.taken ? '#10b981' : 'var(--primary)'} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>{med.name}</h3>
                                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {med.time}</span>
                                    <span>{med.dosage} • {med.frequency}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => toggleTaken(med.id)}
                            style={{
                                padding: '0.6rem 1.25rem',
                                borderRadius: '30px',
                                border: 'none',
                                background: med.taken ? 'var(--bg-app)' : 'var(--primary)',
                                color: med.taken ? 'var(--text-muted)' : 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontWeight: '600',
                                fontSize: '0.9rem',
                                boxShadow: med.taken ? 'none' : '0 4px 12px rgba(99, 102, 241, 0.3)',
                                transition: 'all 0.2s'
                            }}
                        >
                            {med.taken ? <><Check size={18} /> Taken</> : 'Mark as Taken'}
                        </button>
                    </div>
                ))}
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '12px', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <AlertCircle color="#f59e0b" size={20} style={{ marginTop: '2px' }} />
                <div>
                    <h4 style={{ color: '#f59e0b', fontWeight: '600', marginBottom: '0.25rem' }}>AI Reminder</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                        Based on your heart rate logs from the Vitals Tracker, your Lisinopril adherence is critical today. Ensure you don't skip your dose.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MedicationManager;
