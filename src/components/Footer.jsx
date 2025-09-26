import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

const Footer = () => {
  return (
    <footer className="bg-[#606c38] border-t border-primary/50 py-4 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm text-light-gray">
          &copy; {new Date().getFullYear()} MBAI Solutions. All Rights Reserved.
        </p>
        <Link to="/privacy-policy" className="text-xs text-light-gray hover:text-accent transition-colors duration-300">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
};

export default Footer;