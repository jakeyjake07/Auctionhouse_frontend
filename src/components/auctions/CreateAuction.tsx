import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import auctionService from '../../services/auctionService';

const CreateAuction = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startingPrice, setStartingPrice] = useState('');

  const getDefaultEndDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().slice(0, 16);
  };
  const [endDate, setEndDate] = useState(getDefaultEndDate);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await auctionService.createAuction({
        title,
        description,
        startingPrice: Number(startingPrice),
        endDate: new Date(endDate).toISOString()
      });
      navigate('/');
    } catch (err) {
      setError('Failed to create auction');
    }
  };

  return (
    <div>
      <h2>Create New Auction</h2>
      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e: any) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e: any) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Starting Price ($):</label>
          <input
            type="number"
            value={startingPrice}
            onChange={(e: any) => setStartingPrice(e.target.value)}
            required
            min="0.01"
            step="0.01"
          />
        </div>

        <div>
          <label>End Date:</label>
          <input
            type="datetime-local"
            value={endDate}
            onChange={(e: any) => setEndDate(e.target.value)}
            required
          />
        </div>

        <button type="submit">Create Auction</button>
      </form>
    </div>
  );
};

export default CreateAuction;