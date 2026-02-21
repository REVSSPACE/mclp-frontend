import api from './api';

export const accountService = {
    // Get all accounts
    getAccounts: async (filters = {}) => {
        const response = await api.get('/accounts', { params: filters });
        return response.data;
    },

    // Get single account
    getAccount: async (id) => {
        const response = await api.get(`/accounts/${id}`);
        return response.data;
    },

    // Create new account
    createAccount: async (accountData) => {
        const response = await api.post('/accounts', accountData);
        return response.data;
    },

    // Update account
    updateAccount: async (id, accountData) => {
        const response = await api.put(`/accounts/${id}`, accountData);
        return response.data;
    },

    // Delete account
    deleteAccount: async (id) => {
        const response = await api.delete(`/accounts/${id}`);
        return response.data;
    },

    // Get summary
    getSummary: async () => {
        const response = await api.get('/accounts/stats/summary');
        return response.data;
    }
};
