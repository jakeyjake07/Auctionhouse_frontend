import apiCall from './api';

const adminService = {
  getAllUsers: () => apiCall('/Admin/users', 'GET'),

  getAllAuctions: (includeClosed: boolean) =>
    apiCall(`/Admin/auctions/all?includeClosed=${includeClosed}`, 'GET'),

  toggleUserActive: async (userId: number) => {
    console.log('Calling API for user:', userId);
    try {
      const response = await apiCall(`/Admin/users/${userId}/toggle-active`, 'PUT');
      console.log('API response:', response);
      return response;
    } catch (error) {
      console.error('API call failed:', error);
      throw error;
    }
  },

  toggleAuctionActive: (auctionId: number) =>
    apiCall(`/Admin/auctions/${auctionId}/toggle-active`, 'PUT'),
};

export default adminService;