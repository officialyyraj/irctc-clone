import React, { useState, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Trains from './pages/Trains';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import Ticket from './pages/Ticket';
import History from './pages/History';
import Login from './pages/Login';

// ── App Context (global state) ──────────────────────────────────────
export const AppContext = createContext(null);

export function useApp() {
  return useContext(AppContext);
}

export default function App() {
  const [page, setPage] = useState('home');          // current page
  const [user, setUser] = useState(null);            // logged in user
  const [searchParams, setSearchParams] = useState(null); // search query
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [bookedTicket, setBookedTicket] = useState(null);

  const navigate = (p) => { setPage(p); window.scrollTo(0, 0); };

  const ctx = {
    page, navigate, user, setUser,
    searchParams, setSearchParams,
    selectedTrain, setSelectedTrain,
    selectedClass, setSelectedClass,
    bookedTicket, setBookedTicket,
  };

  const renderPage = () => {
    switch (page) {
      case 'home':     return <Home />;
      case 'trains':   return <Trains />;
      case 'booking':  return <Booking />;
      case 'payment':  return <Payment />;
      case 'ticket':   return <Ticket />;
      case 'history':  return <History />;
      case 'login':    return <Login />;
      default:         return <Home />;
    }
  };

  return (
    <AppContext.Provider value={ctx}>
      <div style={{ minHeight: '100vh', background: 'var(--navy)' }}>
        <Navbar />
        <main>{renderPage()}</main>
      </div>
    </AppContext.Provider>
  );
}