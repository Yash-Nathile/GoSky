import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-column">
          <h3 className="text-lg font-semibold mb-3">GoSky</h3>
          <p className="text-sm leading-6">
            Your trusted platform for seamless travel planning, bookings, and more.
          </p>
        </div>

        <div className="footer-column">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Destinations</a></li>
            <li><a href="#" className="hover:text-white">Bookings</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@gosky.com</li>
            <li>Phone: +1 234 567 890</li>
            <li>Address: 123 Sky Avenue, Travel City</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GoSky #Yash
      </div>
    </footer>
  );
}