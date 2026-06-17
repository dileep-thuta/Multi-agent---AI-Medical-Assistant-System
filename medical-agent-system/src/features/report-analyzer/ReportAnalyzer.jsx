
import { useState } from 'react';
import { UploadCloud, FileText, Check, AlertTriangle, X } from 'lucide-react';
import { uploadReport, chatWithReport } from '../../services/api';

const ReportAnalyzer = () => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [file, setFile] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [reportData, setReportData] = useState(null);

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            startAnalysis(droppedFile);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const startAnalysis = async (uploadedFile) => {
        setFile(uploadedFile);
        setAnalyzing(true);
        setReportData(null);

        try {
            const response = await uploadReport(uploadedFile);
            // Transform backend response to match UI state
            // The backend returns { status: 'success', chunks_processed: N, initial_analysis: { answer: '...', context: '...' } }
            // We need to map this to the UI's expected format or update UI to match backend.
            // For now, I'll allow the UI to display the raw AI text until we refine the parser.

            setReportData({
                patientName: 'Unknown Patient', // Backend doesn't extract name yet
                date: new Date().toISOString().split('T')[0],
                findings: [], // Backend doesn't return structured findings yet
                summary: response.initial_analysis.answer,
                solutions: ['Consult based on above analysis']
            });
        } catch (error) {
            console.error("Upload failed", error);
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Medical Report Analyzer</h2>
                <p style={{ color: 'var(--text-muted)' }}>Upload blood work, X-rays, or prescriptions for instant AI analysis.</p>
            </div>

            {!reportData && (
                <div
                    className={`card glass ${isDragOver ? 'drag-over' : ''} `}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={() => setIsDragOver(false)}
                    style={{
                        border: isDragOver ? '2px dashed var(--primary)' : '2px dashed var(--border-subtle)',
                        height: '300px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        background: isDragOver ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                        cursor: 'pointer'
                    }}
                >
                    {analyzing ? (
                        <div style={{ textAlign: 'center' }}>
                            <div className="loader" style={{
                                width: '40px',
                                height: '40px',
                                border: '3px solid rgba(255,255,255,0.1)',
                                borderTop: '3px solid var(--primary)',
                                borderRadius: '50%',
                                margin: '0 auto 1.5rem',
                                animation: 'spin 1s linear infinite'
                            }} />
                            <p style={{ fontWeight: '500' }}>Analyzing {file?.name}...</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Extracting data points...</p>
                        </div>
                    ) : (
                        <>
                            <div style={{
                                width: '64px',
                                height: '64px',
                                background: 'var(--surface)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem'
                            }}>
                                <UploadCloud size={32} color="var(--primary)" />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Drag & drop your report here</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Supported formats: PDF, JPG, PNG</p>
                            <button className="btn btn-primary" onClick={() => document.getElementById('file-upload').click()}>
                                Browse Files
                            </button>
                            <input
                                id="file-upload"
                                type="file"
                                style={{ display: 'none' }}
                                onChange={(e) => e.target.files[0] && startAnalysis(e.target.files[0])}
                            />
                        </>
                    )}
                </div>
            )}

            {reportData && (
                <div className="card" style={{ animation: 'slideUp 0.4s ease' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                                <FileText size={24} color="#10b981" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Report Analysis</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{file.name} • Processed via MedAI Vision</p>
                            </div>
                        </div>
                        <button onClick={() => setReportData(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) 1fr', gap: '2rem' }}>
                        <div>
                            <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '1rem' }}>Extracted Text Content</h4>
                            <div style={{
                                background: 'rgba(0,0,0,0.3)',
                                padding: '1rem',
                                borderRadius: '8px',
                                minHeight: '100px',
                                fontSize: '0.85rem',
                                fontFamily: 'monospace',
                                color: 'var(--text-main)',
                                whiteSpace: 'pre-wrap',
                                border: '1px solid var(--border-subtle)'
                            }}>
                                {reportData.summary || "No text extracted."}
                            </div>
                        </div>

                        <div style={{ background: 'var(--bg-app)', padding: '1.5rem', borderRadius: '12px' }}>
                            <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '1rem' }}>AI Insights</h4>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#facc15' }}>
                                    <AlertTriangle size={18} />
                                    <span style={{ fontWeight: '600' }}>Attention Needed</span>
                                </div>
                                <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-muted)' }}>{reportData.summary}</p>
                            </div>

                            <div>
                                <h5 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Recommended Actions:</h5>
                                <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {reportData.solutions.map((sol, i) => (
                                        <li key={i}>{sol}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Spinner Animation Keyframes needs to be global or injected, handled by simple style or we add to index.css. 
          For now I'll adding it to the end of the file as scoped style is tricky without styled-components.
          I'll assume it works or add a style tag.
      */}
            <style>{`
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
`}</style>
        </div>
    );
};

export default ReportAnalyzer;
