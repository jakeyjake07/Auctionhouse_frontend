export interface User {
    id: number;
    username: string;
    email: string;
}

export interface LoginDto {
    username: string;
    password: string;
}

export interface RegisterDto {
    username: string;
    password: string;
    email: string;
}

export interface LoginResponse {
    userId: number;
    username: string;
    email: string;
    token: string;
}

export interface Auction {
    id: number;
    title: string;
    description: string;
    startingPrice: number;
    currentHighestBid: number;
    startDate: string;
    endDate: string;
    sellerId: number;
    sellerName: string;
    isOpen: boolean;
    bidCount: number;
    isActive: boolean;
}

export interface CreateAuctionDto {
    title: string;
    description: string;
    startingPrice: number;
    endDate: string;
}

export interface Bid {
    id: number;
    amount: number;
    bidDate: string;
    userId: number;
    username: string;
    auctionId: number;
}

export interface PlaceBidDto {
    auctionId: number;
    amount: number;
}