import axios from 'axios';

// Use relative path for API calls. 
// In dev, Vite proxies this to localhost:8000.
// In prod (Electron), we might need to handle this differently if serving static files, 
// but for "Network Sharing" via Vite server, this is correct.
const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const analyzeSymptoms = async (text) => {
    try {
        const formData = new FormData();
        formData.append('text', text);
        const response = await api.post('/analyze-symptoms', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    } catch (error) {
        console.error("API Error - analyzeSymptoms:", error);
        throw error;
    }
};

export const uploadReport = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/process-report', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    } catch (error) {
        console.error("API Error - uploadReport:", error);
        throw error;
    }
};

export const chatWithReport = async (query) => {
    try {
        const formData = new FormData();
        formData.append('query', query);
        const response = await api.post('/chat-report', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    } catch (error) {
        console.error("API Error - chatWithReport:", error);
        throw error;
    }
}

export default api;
