import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import adminService from '../../services/adminService.ts';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [auctions, setAuctions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showClosed, setShowClosed] = useState(false);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('Checkbox changed to:', e.target.checked);
    setShowClosed(e.target.checked);
  };
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/');
      return;
    }
    fetchData();
  }, [user, navigate, showClosed]);

  const fetchData = async () => {
    console.log('Fetching admin data with showClosed:', showClosed);
    try {
      const [usersData, auctionsData] = await Promise.all([
        adminService.getAllUsers(),
        adminService.getAllAuctions(showClosed)
      ]);
      console.log('Users data:', usersData);
      console.log('Auctions data:', auctionsData);
      console.log('Number of auctions received:', auctionsData?.length);


      auctionsData?.forEach((auction: any) => {
        console.log(`Auction ${auction.id}: isOpen=${auction.isOpen}, isActive=${auction.isActive}`);
      });

      setUsers(usersData);
      setAuctions(auctionsData);
    } catch (err) {
      console.error('Admin fetch error:', err);
      setError('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserActive = async (userId: number) => {
    console.log('Toggling user:', userId);
    try {
      const result = await adminService.toggleUserActive(userId);
      console.log('Toggle result:', result);
      fetchData();
    } catch (err) {
      console.error('Toggle error details:', err);
      setError('Failed to toggle user status');
    }
  };

  const toggleAuctionActive = async (auctionId: number) => {
    try {
      await adminService.toggleAuctionActive(auctionId);
      fetchData();
    } catch (err) {
      setError('Failed to toggle auction status');
    }
  };

  if (loading) return <div className="admin-container">Loading...</div>;

  return (
    <div className="admin-container">
      <h2 className="admin-header">Admin Dashboard</h2>
      {error && <p className="error">{error}</p>}

      <div className="checkbox-container">
        <label htmlFor="showClosed">Show closed auctions</label>
        <input
          type="checkbox"
          id="showClosed"
          checked={showClosed}
          onChange={handleCheckboxChange}
        />

      </div>

      <h3 className="section-title">Users</h3>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <span className={user.isActive ? 'status-active' : 'status-inactive'}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td>
                <button
                  className={`admin-btn ${user.isActive ? 'admin-btn-deactivate' : 'admin-btn-activate'}`}
                  onClick={() => toggleUserActive(user.id)}
                >
                  {user.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="section-title">Auctions</h3>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Seller</th>
            <th>Current Bid</th>
            <th>Status</th>
            <th>Active</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {auctions.map(auction => (
            <tr key={auction.id}>
              <td>{auction.id}</td>
              <td>{auction.title}</td>
              <td>{auction.sellerName}</td>
              <td>${auction.currentHighestBid}</td>
              <td>
                <span className={auction.isOpen ? 'status-open' : 'status-closed'}>
                  {auction.isOpen ? 'Open' : 'Closed'}
                </span>
              </td>
              <td>
                <span className={auction.isActive ? 'status-active' : 'status-inactive'}>
                  {auction.isActive ? 'Yes' : 'No'}
                </span>
              </td>
              <td>
                <button
                  className={`admin-btn ${auction.isActive ? 'admin-btn-deactivate' : 'admin-btn-activate'}`}
                  onClick={() => toggleAuctionActive(auction.id)}
                >
                  {auction.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;