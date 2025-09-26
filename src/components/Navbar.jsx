import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa'; // Icons for the menu

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = (
    <>
      <Link to="/" className="block md:inline-block text-neutral hover:text-warm px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300" onClick={() => setIsOpen(false)}>Home</Link>
      <Link to="/services" className="block md:inline-block text-neutral hover:text-warm px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300" onClick={() => setIsOpen(false)}>Services</Link>
      <Link to="/portfolio" className="block md:inline-block text-neutral hover:text-warm px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300" onClick={() => setIsOpen(false)}>Portfolio</Link>
      <Link to="/contact" className="block md:inline-block text-neutral hover:text-warm px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300" onClick={() => setIsOpen(false)}>Contact</Link>
    </>
  );

  return (
    <nav className="bg-[#283618] fixed top-0 left-0 right-0 z-50 border-b border-primary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-accent font-bold text-2xl tracking-wider">
              MBAI
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks}
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-neutral hover:text-warm focus:outline-none">
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#283618] border-t border-primary/50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;