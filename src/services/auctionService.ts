import apiCall from "./api";

const auctionService = {
    getOpenAuctions: () => apiCall('/Auction'),
    searchAuctions: (title: string) => apiCall(`/Auction/search?title=${title}`),
    searchAllAuctions: (title: string, includeClosed: boolean) =>
        apiCall(`/Auction/search-all?title=${encodeURIComponent(title)}&includeClosed=${includeClosed}`, 'GET'),
    getAuctionById: (id: number) => apiCall(`/Auction/${id}`),

    createAuction: (data: any) => apiCall('/Auction', 'POST', data),
    getUserAuctions: (userId: number) => apiCall(`/Auction/user/${userId}`),
    updateAuction: (id: number, data: any) => apiCall(`/Auction/${id}`, 'PUT', data),
    deleteAuction: (id: number) => apiCall(`/Auction/${id}`, 'DELETE'),


    toggleAuctionActive: (id: number) => apiCall(`/Admin/auctions/${id}/toggle-active`, 'PUT'),
    getAllAuctions: (includeClosed: boolean) => apiCall(`/Admin/auctions/all?includeClosed=${includeClosed}`),
}

export default auctionService;