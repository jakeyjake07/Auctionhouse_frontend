import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import auctionService from '../services/auctionService';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
    const [auctions, setAuctions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchAuctions = async () => {
            try {
                const data = await auctionService.getOpenAuctions();
                setAuctions(data);
            } catch (error) {
                console.error('Failed to fetch auctions');
            } finally {
                setLoading(false);
            }
        };
        fetchAuctions();
    }, []);

    if (loading) return <div className='container'>Loading...</div>;

    return (
        <div className='container'>
            <div className='header-with-button'>
                <h2>Open Auctions</h2>
                {user && (
                    <Link to="/create">
                        <button>+ Create New Auction</button>
                    </Link>
                )}
            </div>
            {auctions.length === 0 ? (
                <p>No open auctions available</p>

            ) : (
                <div className='auction-grid'>
                    {auctions.map((auction) => (
                        <div key={auction.id} className='auction-card'>
                            <h3>{auction.title}</h3>
                            <p>{auction.description}</p>
                            <p>Current bid: ${auction.currentHighestBid}</p>
                            <p>Ends: {new Date(auction.endDate).toLocaleDateString()}</p>
                            <Link to={`/auction/${auction.id}`}>View Details</Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;