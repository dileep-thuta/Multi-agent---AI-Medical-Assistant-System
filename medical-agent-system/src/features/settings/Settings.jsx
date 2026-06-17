import { useState } from 'react';
import { Moon, Bell, Volume2, Shield, RefreshCw } from 'lucide-react';

const Settings = () => {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [voiceVolume, setVoiceVolume] = useState(80);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Settings</h2>
                <p style={{ color: 'var(--text-muted)' }}>Manage your preferences and system configuration.</p>
            </div>

            <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Moon size={20} /> Appearance
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div>
                        <p style={{ fontWeight: '500' }}>Dark Mode</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Use the premium dark theme</p>
                    </div>
                    <label className="switch">
                        <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                        <span className="slider round"></span>
                    </label>
                </div>
            </div>

            <div className="card">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Bell size={20} /> Notifications & Voice
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div>
                        <p style={{ fontWeight: '500' }}>Enable Notifications</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Receive alerts for analysis completion</p>
                    </div>
                    <label className="switch">
                        <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
                        <span className="slider round"></span>
                    </label>
                </div>
                <div style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <p style={{ fontWeight: '500' }}>Voice Assistant Volume</p>
                        <span style={{ color: 'var(--primary)' }}>{voiceVolume}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={voiceVolume}
                        onChange={(e) => setVoiceVolume(e.target.value)}
                        style={{ width: '100%', accentColor: 'var(--primary)' }}
                    />
                </div>
            </div>

            <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f87171' }}>
                    <Shield size={20} /> Danger Zone
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontWeight: '500' }}>Reset System Data</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Clear all local history and cached reports</p>
                    </div>
                    <button className="btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171' }}>
                        <RefreshCw size={16} /> Reset All
                    </button>
                </div>
            </div>

            <style>{`
        .switch { position: relative; display: inline-block; width: 50px; height: 26px; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #334155; transition: .4s; border-radius: 34px; }
        .slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; }
        input:checked + .slider { background-color: var(--primary); }
        input:checked + .slider:before { transform: translateX(24px); }
      `}</style>
        </div>
    );
};

export default Settings;
