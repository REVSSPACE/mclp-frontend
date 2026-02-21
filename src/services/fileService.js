import api from './api';

export const fileService = {
    // Get all files
    getFiles: async (filters = {}) => {
        const response = await api.get('/files', { params: filters });
        return response.data;
    },

    // Get single file
    getFile: async (id) => {
        const response = await api.get(`/files/${id}`);
        return response.data;
    },

    // Create new file
    createFile: async (fileData) => {
        const response = await api.post('/files', fileData);
        return response.data;
    },

    // Update file
    updateFile: async (id, fileData) => {
        const response = await api.put(`/files/${id}`, fileData);
        return response.data;
    },

    // Update project status
    updateProjectStatus: async (id, projectStatus) => {
        const response = await api.put(`/files/${id}/status`, { projectStatus });
        return response.data;
    },

    // Update handling status
    updateHandlingStatus: async (id, statusData) => {
        const response = await api.put(`/files/${id}/handling-status`, statusData);
        return response.data;
    },

    // Delete file
    deleteFile: async (id) => {
        const response = await api.delete(`/files/${id}`);
        return response.data;
    },

    // Get dashboard stats
    getDashboardStats: async () => {
        const response = await api.get('/files/stats/dashboard');
        return response.data;
    }
};
