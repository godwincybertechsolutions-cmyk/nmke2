import React from 'react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4">New <span className="text-brand-orange">Manyatta</span></h3>
            <p className="text-gray-400">
              Your trusted partner in Kenyan real estate and tourism. We are dedicated to providing exceptional service and unforgettable experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Properties for Sale</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Properties for Rent</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Tours & Safaris</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">List your Property</a></li>
            </ul>
          </div>
          
          {/* Stay Updated */}
          <div className="md:col-span-2 lg:col-span-2">
             <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
             <p className="text-gray-400 mb-4">Subscribe to our newsletter for the latest listings and travel deals.</p>
             <form className="flex flex-col sm:flex-row gap-2">
                <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-orange" />
                <button type="submit" className="bg-brand-orange text-white font-semibold py-2 px-6 rounded-md hover:bg-brand-orange/90 transition-colors duration-300 flex-shrink-0">Subscribe</button>
             </form>
             <div className="mt-6">
                <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-brand-orange"><FacebookIcon /></a>
                  <a href="#" className="text-gray-400 hover:text-brand-orange"><TwitterIcon /></a>
                  <a href="#" className="text-gray-400 hover:text-brand-orange"><InstagramIcon /></a>
                  <a href="#" className="text-gray-400 hover:text-brand-orange"><LinkedInIcon /></a>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} New Manyatta Kenya. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;