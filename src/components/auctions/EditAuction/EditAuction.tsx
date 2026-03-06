import { useState } from 'react';

interface EditAuctionProps {
  auction: any;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}

const EditAuction = ({ auction, onSave, onCancel }: EditAuctionProps) => {
  const [title, setTitle] = useState(auction.title);
  const [description, setDescription] = useState(auction.description);
  const [startingPrice, setStartingPrice] = useState(auction.startingPrice);
  const [endDate, setEndDate] = useState(
    new Date(auction.endDate).toISOString().slice(0, 16)
  );

  const hasBids = auction.bidCount > 0;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const updateData: any = {
      title,
      description,
      endDate: new Date(endDate).toISOString()
    };

    if (!hasBids) {
      updateData.startingPrice = Number(startingPrice);
    }

    await onSave(updateData);
  };

  return (
    <form onSubmit={handleSubmit} className="edit-form">
      <div>
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
        />
      </div>

      <div>
        <label>Starting Price ($):</label>
        <input
          type="number"
          value={startingPrice}
          onChange={(e) => setStartingPrice(e.target.value)}
          required
          min="0"
          step="1"
          disabled={hasBids}
          className={hasBids ? 'price-input-disabled' : 'price-input-enabled'}
        />
        {hasBids && (
          <small className="price-help-text">
            Price cannot be changed because this auction has bids
          </small>
        )}
      </div>

      <div>
        <label>End Date:</label>
        <input
          type="datetime-local"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />
      </div>

      <div className="edit-form-buttons">
        <button type="submit">Save Changes</button>
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditAuction;