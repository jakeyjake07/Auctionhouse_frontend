
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import Navbar from './components/common/Navbar'
import Home from './components/Home'
import Login from './components/auth/Login'
import { Routes, Route } from 'react-router-dom'
import Register from './components/auth/Register'
import CreateAuction from './components/auctions/CreateAuction'
import AuctionDetails from './components/auctions/AuctionDetails'
import UserAuctions from './components/auctions/UserAuctions'
import Search from './components/auctions/Search'
import AdminDashboard from './components/admin/AdminDashboard'

function App() {


  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/auction/:id" element={<AuctionDetails />} />
            <Route path="/create" element={<CreateAuction />} />
            <Route path="/my-auctions" element={<UserAuctions />} />
            <Route path="/search" element={<Search />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
