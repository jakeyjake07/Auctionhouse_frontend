import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import auctionService from '../../services/auctionService';
import bidService from '../../services/bidService';
import EditAuction from './EditAuction/EditAuction';

const AuctionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [auction, setAuction] = useState<any>(null);
  const [bids, setBids] = useState<any[]>([]);
  const [bidAmount, setBidAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchAuction();
  }, [id]);

  const fetchAuction = async () => {
    try {
      const data = await auctionService.getAuctionById(Number(id));
      setAuction(data.auction);
      if (data.bids) {
        setBids(data.bids);
      } else if (data.winningBid) {
        setBids([data.winningBid]);
      } else {
        setBids([]); // 
      }
    } catch (error) {
      setError('Failed to load auction');
    } finally {
      setLoading(false);
    }
  };

  const handleBidSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await bidService.placeBid({
        auctionId: Number(id),
        amount: Number(bidAmount)
      });
      setBidAmount('');
      fetchAuction();
    } catch (error) {
      setError('Failed to place bid');
    }
  };

  const handleRetractBid = async (bidId: number) => {
    if (!window.confirm('Are you sure you want to retract this bid?')) {
      return;
    }

    try {
      await bidService.retractBid(bidId);
      fetchAuction();
    } catch (error) {
      setError('Failed to retract bid. Make sure it is the highest bid and auction is still open.');
    }
  };

  const handleUpdateAuction = async (data: any) => {
    try {
      await auctionService.updateAuction(Number(id), data);
      setIsEditing(false);
      fetchAuction();
    } catch (error) {
      setError('Failed to update auction');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!auction) return <div>Auction not found</div>;

  const isOwner = Number(user?.id) === Number(auction.sellerId);
  const canBid = user && !isOwner && auction.isOpen;

  return (
    <div className="container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Auctions
      </button>

      <div className="auction-details-container">

        <div className="auction-info-column">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>{auction.title}</h2>
            {user && isOwner && !isEditing && auction.isOpen && (
              <button onClick={() => setIsEditing(true)} className="edit-btn">
                Edit Auction
              </button>
            )}
          </div>

          {isEditing ? (
            <EditAuction
              auction={auction}
              onSave={handleUpdateAuction}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <>
              <p>{auction.description}</p>

              <div style={{ marginTop: '20px' }}>
                <p><strong>Starting Price:</strong> ${auction.startingPrice}</p>
                <p><strong>Current Highest Bid:</strong> ${auction.currentHighestBid}</p>
                <p><strong>Ends:</strong> {new Date(auction.endDate).toLocaleString()}</p>
                <p><strong>Status:</strong> {auction.isOpen ? 'Open' : 'Closed'}</p>
                <p><strong>Seller:</strong> {auction.sellerName}</p>
              </div>

              {auction.isOpen && canBid && (
                <form onSubmit={handleBidSubmit} className="bid-form">
                  <input
                    type="number"
                    placeholder="Enter bid amount"
                    value={bidAmount}
                    onChange={(e: any) => setBidAmount(e.target.value)}
                    required
                    min={auction.currentHighestBid + 1}
                    step="1"
                  />
                  <button type="submit">Place Bid</button>
                </form>
              )}
            </>
          )}
        </div>


        <div className="bids-column">
          {auction.isOpen ? (
            <>
              <h3>Bid History ({bids.length})</h3>
              <div className="bid-list">
                {bids.length === 0 ? (
                  <p>No bids yet</p>
                ) : (
                  bids.map((bid) => (
                    <div key={bid.id} className="bid-item">
                      <div>
                        <span className="bid-user">{bid.username}</span>
                        <span className="bid-amount"> bid ${bid.amount}</span>
                      </div>
                      <div className="bid-date">{new Date(bid.bidDate).toLocaleString()}</div>
                      {Number(user?.id) === Number(bid.userId) && auction.isOpen && (
                        <button
                          className="retract-btn"
                          onClick={() => handleRetractBid(bid.id)}
                        >
                          Retract Bid
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <>
              <h3>Auction Closed</h3>
              {bids.length > 0 ? (
                <div className="winner-info">
                  <h4>Winner: {bids[0].username}</h4>
                  <p>Winning Bid: ${bids[0].amount}</p>
                </div>
              ) : (
                <p>No bids were placed on this auction</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>

  );
};

export default AuctionDetails;