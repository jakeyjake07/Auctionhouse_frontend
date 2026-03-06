import apiCall from './api';

const bidService = {
    placeBid: (data: any) => apiCall('/Bid', 'POST', data),
    getBidsForAuction: (auctionId: number) => apiCall(`/Bid/auction/${auctionId}`),
    getBidById: (id: number) => apiCall(`/Bid/${id}`),
    retractBid: (id: number) => apiCall(`/Bid/${id}`, 'DELETE')
};

export default bidService;