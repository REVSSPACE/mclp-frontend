import api from './api';

export const documentService = {
    // Get all documents
    getDocuments: async (category = null) => {
        const params = category ? { category } : {};
        const response = await api.get('/documents', { params });
        return response.data;
    },

    // Upload document
    uploadDocument: async (file, category) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', category);

        const response = await api.post('/documents/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    // Download document
    downloadDocument: async (id) => {
        const response = await api.get(`/documents/download/${id}`, {
            responseType: 'blob'
        });
        return response.data;
    },

    // Delete document
    deleteDocument: async (id) => {
        const response = await api.delete(`/documents/${id}`);
        return response.data;
    }
};
