import { LayoutDashboard, Stethoscope, FileText, Settings, Activity, BookOpen, Pill } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'vitals', label: 'Vitals Tracker', icon: Activity },
        { id: 'medications', label: 'Medications', icon: Pill },
        { id: 'symptoms', label: 'Symptom Check', icon: Stethoscope },
        { id: 'reports', label: 'Report Analysis', icon: FileText },
        { id: 'awareness', label: 'Health Hub', icon: BookOpen },
    ];

    return (
        <aside className="glass" style={{ width: '260px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem' }}>
                <div style={{ width: '36px', height: '36px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Activity color="white" size={20} />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.5px' }}>MediAgent</h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.875rem 1rem',
                                background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                cursor: 'pointer',
                                textAlign: 'left',
                                fontSize: '0.95rem',
                                fontWeight: isActive ? '600' : '400',
                                transition: 'all 0.2s ease',
                                borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent'
                            }}
                        >
                            <Icon size={20} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <button
                    className="btn-ghost"
                    onClick={() => setActiveTab('settings')}
                    style={{
                        width: '100%',
                        justifyContent: 'flex-start',
                        padding: '0.75rem 1rem',
                        color: activeTab === 'settings' ? 'var(--primary)' : 'var(--text-muted)',
                        background: activeTab === 'settings' ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
                    }}
                >
                    <Settings size={20} />
                    Settings
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
