import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-8">
      <div className="container mx-auto px-6">
        {/* Top Section - CTA */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Career?</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Join thousands of students who have discovered their ideal career path with our comprehensive assessment tool.
          </p>
          <Link 
            to="/career-test" 
            className="inline-block bg-black hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-md transition duration-300"
          >
            Start Your Career Journey!
          </Link>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">CareerExplorer</h3>
            <p className="text-gray-400">
              Helping students discover their ideal career path through personalized assessments and resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>Home</li>
              <li>Career Test</li>
              <li>Explore Careers</li>
              <li>About Us</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>Career Blog</li>
              <li>Industry Reports</li>
              <li>Success Stories</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>support@careerexplorer.com</li>
              <li>1-800-CAREERS</li>
              <li>123 Education Lane</li>
              <li>Career City, CC 10101</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-400">
          <p>© 2025 CareerExplorer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;