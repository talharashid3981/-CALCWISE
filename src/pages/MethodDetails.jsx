// pages/MethodDetails.jsx
import React from 'react'
import { Link, useParams } from 'react-router-dom'

const MethodDetails = () => {
  const { methodId } = useParams()
  
  const methodInfo = {
    'fixed-point': {
      name: 'Fixed Point Iteration',
      description: 'Solve equations using iterative fixed point method',
      available: true,
      path: '/fixed-point'
    }
  }

  const method = methodInfo[methodId]

  if (!method) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Method Not Found</h1>
          <Link to="/methods" className="text-blue-500 hover:text-blue-700">
            Back to Methods
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{method.name}</h1>
          <p className="text-gray-600 mb-6">{method.description}</p>
          
          {method.available ? (
            <Link 
              to={method.path}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold inline-block"
            >
              Use Calculator
            </Link>
          ) : (
            <Link 
              to="/coming-soon"
              className="bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold inline-block cursor-not-allowed"
            >
              Coming Soon
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default MethodDetails