import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import auctionService from '../../services/auctionService';
import { useState, useEffect } from 'react';

const UserAuctions = () => {
	const [auctions, setAuctions] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const navigate = useNavigate();
	const { user } = useAuth();

	useEffect(() => {
		if (!user) {
			navigate('/login');
			return;
		}

		const fetchMyAuctions = async () => {
			try {
				const data = await auctionService.getUserAuctions(user.id);
				setAuctions(data);
			} catch (err) {
				setError('Failed to load your auctions');
			} finally {
				setLoading(false);
			}
		};

		fetchMyAuctions();
	}, [user, navigate]);

	const handleDelete = async (id: number) => {

		if (window.confirm('Are you sure you want to delete this auction?')) {
			try {
				await auctionService.deleteAuction(id);
				setAuctions(auctions.filter(a => a.id !== id));
			} catch (err) {
				setError('Failed to delete auction');
			}
		}
	};

	if (!user) return null;
	if (loading) return <div className="container">Loading...</div>;

	return (
		<div className="container">
			<h2>My Auctions</h2>
			{error && <p className="error">{error}</p>}

			{auctions.length === 0 ? (
				<p>You haven't created any auctions yet.</p>
			) : (
				<div className="auction-grid">
					{auctions.map((auction) => (
						<div key={auction.id} className="auction-card">
							<h3>{auction.title}</h3>
							<p>{auction.description.substring(0, 100)}...</p>

							<p><strong>Current bid:</strong> ${auction.currentHighestBid}</p>
							<p><strong>Status:</strong> {auction.isOpen ? 'Open' : 'Closed'}</p>
							<p><strong>Ends:</strong> {new Date(auction.endDate).toLocaleDateString()}</p>

							<div className="auction-actions">
								<Link to={`/auction/${auction.id}`}>
									<button>View</button>
								</Link>
								{auction.isOpen && (
									<button className="delete-btn" onClick={() => handleDelete(auction.id)}>
										Delete
									</button>
								)}
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default UserAuctions;