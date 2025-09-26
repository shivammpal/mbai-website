import React from 'react';
import { Outlet, useLocation } from 'react-router-dom'; // Import useLocation
import { AnimatePresence } from 'framer-motion'; // Import AnimatePresence
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const location = useLocation(); // Get the current page location

  return (
    <div className="flex flex-col min-h-screen bg-[#fefae0] text-light-gray">
      <Navbar />
      
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          {/* Use location.pathname as a key to make AnimatePresence detect route changes */}
          <div key={location.pathname}>
            <Outlet />
          </div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;