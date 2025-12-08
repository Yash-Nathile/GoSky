import React, { useContext } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Inventery from './pages/Announcement/Announcement';
import NFT from './pages/NFT/NFT';
import FAQ from './pages/FAQ/FAQ';
import Contact from './pages/Contact/Contact';
import Login from './components/Login/Login';
import { AuthContext } from './context/AuthContext';

export default function App() {
  const location = useLocation();
  const { isAuthenticated } = useContext(AuthContext);

  function PrivateLayout() {
    // show header/footer only for authenticated users
    return (
      <>
        <Header />
        <main className={`main-content ${location.pathname === '/' ? 'no-top-margin' : ''}`}>
          <Outlet />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* public login/register */}
        <Route path="/login" element={<Login />} />

        {/* protected routes - wrap in PrivateLayout */}
        <Route element={isAuthenticated ? <PrivateLayout /> : <Navigate to="/login" replace />}>
          <Route path="/" element={<Home />} />
          <Route path="/Announcement" element={<Inventery />} />
          <Route path="/nft" element={<NFT />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* fallback: if authenticated send home, otherwise login */}
        <Route path="*" element={isAuthenticated ? <Navigate to="/" replace /> : <Navigate to="/login" replace />} />
      </Routes>
    </AnimatePresence>
  );
}