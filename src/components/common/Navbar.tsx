
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" >AuctionHouse</Link>
        {user && <span className="welcome-text">Signed in as: {user.username}</span>}
      </div>
      <div className="navbar-links">

        <Link to="/search">Search</Link>
        {user ? (
          <>

            <Link to="/my-auctions">My Auctions</Link>

            {user && user.isAdmin && (
              <Link to="/admin">Admin</Link>
            )}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>

    </nav >
  );
};

export default Navbar;

