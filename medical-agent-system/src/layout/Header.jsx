import { Bell, User, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ title, setActiveTab }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header style={{
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(12px)',
            zIndex: 10
        }}>
            <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>{title}</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Assistant Agent Active</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <button
                    onClick={toggleTheme}
                    className="btn-ghost"
                    style={{ padding: '0.5rem', borderRadius: '50%', color: 'var(--text-main)' }}
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button className="btn-ghost" style={{ padding: '0.5rem', borderRadius: '50%', color: 'var(--text-main)' }}>
                    <Bell size={20} />
                </button>

                <div
                    onClick={() => setActiveTab('profile')}
                    className="glass"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.5rem 1rem 0.5rem 0.5rem',
                        borderRadius: '2rem',
                        cursor: 'pointer',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)'
                    }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'var(--surface)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-main)'
                    }}>
                        <User size={18} />
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-main)' }}>Dr. Admin</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
