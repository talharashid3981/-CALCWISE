// pages/ComingSoon.jsx
import React from 'react'
import { Link } from 'react-router-dom'

const ComingSoon = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh] p-8">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-4">🚧</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Coming Soon</h1>
        <p className="text-gray-600 leading-relaxed mb-8">
          This numerical method is currently under development. 
          We're working hard to bring you the best calculator experience.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/methods" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
            Browse Available Methods
          </Link>
          <Link to="/" className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ComingSoon