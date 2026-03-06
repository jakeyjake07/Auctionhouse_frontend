import { Link } from 'react-router-dom';
import auctionService from '../../services/auctionService';
import { useState } from 'react';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [includeClosed, setIncludeClosed] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: any) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    try {
      let data;
      if (includeClosed) {
        data = await auctionService.searchAllAuctions(searchTerm, includeClosed);
      }

      else {
        data = await auctionService.searchAuctions(searchTerm);
      }

      setResults(data);
      setSearched(true);
    } catch (error) {
      console.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Search Auctions</h2>

      <form onSubmit={handleSearch}>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e: any) => setSearchTerm(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        <div className="checkbox-container">
          <input
            type="checkbox"
            id="includeClosed"
            checked={includeClosed}
            onChange={(e) => setIncludeClosed(e.target.checked)}
          />
          <label htmlFor="includeClosed">Include closed auctions</label>
        </div>
      </form>

      {searched && (
        <div className="search-results">
          <h3>Results for "{searchTerm}"</h3>
          {results.length === 0 ? (
            <p>No auctions found</p>

          ) : (

            <div className="auction-grid">
              {results.map((auction) => (
                <div key={auction.id} className="auction-card">
                  <h3>{auction.title}</h3>
                  <p>{auction.description.substring(0, 100)}...</p>
                  <p><strong>Current bid:</strong> ${auction.currentHighestBid}</p>
                  <p><strong>Ends:</strong> {new Date(auction.endDate).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> {auction.isOpen ? 'Open' : 'Closed'}</p>
                  <Link to={`/auction/${auction.id}`}>View Details</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;