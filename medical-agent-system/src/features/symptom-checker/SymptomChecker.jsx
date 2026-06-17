import { useState } from 'react';
import { Search, AlertCircle, CheckCircle, Activity, ArrowRight, Mic } from 'lucide-react';
import { analyzeSymptoms } from '../../services/api';

const SymptomChecker = () => {
    const [symptoms, setSymptoms] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleAnalyze = async () => {
        if (!symptoms.trim()) return;

        setIsAnalyzing(true);
        setResult(null);

        try {
            const data = await analyzeSymptoms(symptoms);
            setResult(data);
        } catch (error) {
            console.error("Analysis failed", error);
            // Fallback or error state
        } finally {
            setIsAnalyzing(false);
        }
    };

    const startListening = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Voice Assistant not supported in this browser. Please use Chrome.');
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsAnalyzing(true); // Reusing analyzing state/spinner for "Listening"

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setSymptoms(transcript);
            recognition.stop();
            setIsAnalyzing(false);
        };

        recognition.onerror = (event) => {
            console.error(event.error);
            setIsAnalyzing(false);
        };

        recognition.start();
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Header Section */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>AI Symptom Checker</h2>
                <p style={{ color: 'var(--text-muted)' }}>Describe your symptoms below or use Voice Assistance to speak.</p>
            </div>

            {/* Input Section */}
            <div className="card glass" style={{ position: 'relative' }}>
                <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Type specific symptoms or click the Mic to speak..."
                    style={{
                        width: '100%',
                        height: '150px',
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '1rem',
                        color: 'var(--text-main)',
                        fontSize: '1rem',
                        resize: 'none',
                        outline: 'none',
                        fontFamily: 'inherit'
                    }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem' }}>
                    <button
                        className="btn glass"
                        onClick={startListening}
                        style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0, justifyContent: 'center' }}
                        title="Use Voice Assistant"
                    >
                        <Mic size={20} color="var(--accent)" />
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        style={{ opacity: isAnalyzing ? 0.7 : 1 }}
                    >
                        {isAnalyzing ? (
                            <>
                                <Activity className="animate-pulse" size={20} /> Processing...
                            </>
                        ) : (
                            <>
                                <Search size={20} /> Analyze Symptoms
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Results Section */}
            {result && (
                <div className="card" style={{ borderTop: '4px solid var(--primary)', animation: 'fadeIn 0.5s ease' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <CheckCircle size={24} color="#10b981" />
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Analysis Complete</h3>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 2fr) 1fr', gap: '2rem' }}>

                        {/* Main Findings */}
                        <div>
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.875rem', textTransform: 'uppercase' }}>Potential Conditions</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {result.conditions.map((condition, idx) => (
                                    <div key={idx} style={{
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <div>
                                            <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{condition.name}</p>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                padding: '0.125rem 0.5rem',
                                                borderRadius: '99px',
                                                background: condition.urgency === 'High' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                                                color: condition.urgency === 'High' ? '#f87171' : 'var(--text-muted)'
                                            }}>
                                                Urgency: {condition.urgency}
                                            </span>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>{condition.probability}%</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Match</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recommendations Sidebar */}
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px' }}>
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase' }}>AI Recommendations</h4>
                            <p style={{ fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                                {result.summary}
                            </p>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {result.recommendations.map((rec, idx) => (
                                    <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9rem' }}>
                                        <ArrowRight size={16} color="var(--primary)" style={{ marginTop: '4px' }} />
                                        {rec}
                                    </li>
                                ))}
                            </ul>
                            {result.hospital_advice && (
                                <div style={{
                                    marginTop: '1.5rem',
                                    padding: '1rem',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.2)',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    gap: '0.75rem',
                                    alignItems: 'start'
                                }}>
                                    <AlertCircle size={20} color="#f87171" style={{ marginTop: '2px', flexShrink: 0 }} />
                                    <div>
                                        <h5 style={{ color: '#f87171', fontWeight: '700', marginBottom: '0.25rem', fontSize: '0.9rem' }}>When to Seek Medical Care</h5>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.4' }}>{result.hospital_advice}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default SymptomChecker;
