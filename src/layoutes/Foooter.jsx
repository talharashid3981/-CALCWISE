// components/Footer.jsx
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-blue-900 font-bold text-sm">C</span>
              </div>
              <h3 className="text-lg font-bold text-white">CALCWISE</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Professional numerical methods calculator for students, engineers, and researchers. 
              Advanced computational solutions made simple.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Quick Links</h4>
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm">
                Home
              </Link>
              <Link to="/methods" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm">
                All Methods
              </Link>
              <Link to="/fixed-point" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm">
                Fixed Point Calculator
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Categories</h4>
            <div className="flex flex-col space-y-3">
              <span className="text-gray-300 text-sm">Root Finding</span>
              <span className="text-gray-300 text-sm">Linear Systems</span>
              <span className="text-gray-300 text-sm">Numerical Integration</span>
              <span className="text-gray-300 text-sm">Differential Equations</span>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <span>📧</span>
                <span>support@calcwise.com</span>
              </p>
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <span>💻</span>
                <span>github.com/calcwise</span>
              </p>
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <span>📚</span>
                <span>Documentation</span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2024 CALCWISE. Advanced Numerical Solutions.
            </p>
            <div className="flex space-x-6">
              <span className="text-gray-400 text-sm">Privacy Policy</span>
              <span className="text-gray-400 text-sm">Terms of Service</span>
              <span className="text-gray-400 text-sm">Cookie Policy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer