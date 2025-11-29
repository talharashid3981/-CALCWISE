// pages/MethodsPage.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const MethodsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const allMethods = [
    {
      category: "Root Finding Methods",
      icon: "🎯",
      methods: [
        { id: 'bisection', name: 'Bisection Method', description: 'Reliable interval halving technique', icon: '⚖️', available: false, color: 'blue' },
        { id: 'false-position', name: 'False Position', description: 'Linear interpolation method', icon: '📊', available: false, color: 'green' },
        { id: 'newton-raphson', name: 'Newton-Raphson', description: 'Fast convergence with derivatives', icon: '🚀', available: false, color: 'purple' },
        { id: 'secant', name: 'Secant Method', description: 'Derivative-free root finding', icon: '📐', available: false, color: 'orange' },
        { id: 'fixed-point', name: 'Fixed Point Iteration', description: 'Iterative functional evaluation', icon: '🔄', available: true, color: 'cyan' }
      ]
    },
    {
      category: "Linear Systems",
      icon: "🧮",
      methods: [
        { id: 'gauss-elimination', name: 'Gauss Elimination', description: 'Systematic elimination method', icon: '🔢', available: false, color: 'blue' },
        { id: 'gauss-jordan', name: 'Gauss-Jordan', description: 'Complete matrix reduction', icon: '🎭', available: false, color: 'green' },
        { id: 'lu-decomposition', name: 'LU Decomposition', description: 'Matrix factorization approach', icon: '🧩', available: false, color: 'purple' },
        { id: 'jacobi', name: 'Jacobi Method', description: 'Iterative solution for linear systems', icon: '⚡', available: false, color: 'orange' },
        { id: 'gauss-seidel', name: 'Gauss-Seidel', description: 'Improved iterative method', icon: '🌀', available: false, color: 'cyan' }
      ]
    },
    {
      category: "Numerical Integration",
      icon: "📊",
      methods: [
        { id: 'trapezoidal', name: 'Trapezoidal Rule', description: 'Linear approximation integration', icon: '📏', available: false, color: 'blue' },
        { id: 'simpson-13', name: "Simpson's 1/3 Rule", description: 'Quadratic approximation', icon: '📈', available: false, color: 'green' },
        { id: 'simpson-38', name: "Simpson's 3/8 Rule", description: 'Cubic approximation', icon: '📉', available: false, color: 'purple' }
      ]
    }
  ]

  const categories = ['all', ...allMethods.map(cat => cat.category)]

  const filteredCategories = allMethods
    .filter(category => selectedCategory === 'all' || category.category === selectedCategory)
    .map(category => ({
      ...category,
      methods: category.methods.filter(method => 
        method.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        method.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter(category => category.methods.length > 0)

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      orange: 'from-orange-500 to-orange-600',
      cyan: 'from-cyan-500 to-cyan-600'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Numerical Methods Library
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive collection of computational algorithms and mathematical tools
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search methods by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap justify-center">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {category === 'all' ? 'All Methods' : category.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Methods Grid */}
        <div className="space-y-12">
          {filteredCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-gray-900 to-blue-900 px-6 py-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{category.icon}</span>
                  <h2 className="text-2xl font-bold text-white">{category.category}</h2>
                  <span className="bg-white/20 text-white/90 px-3 py-1 rounded-full text-sm">
                    {category.methods.length} methods
                  </span>
                </div>
              </div>

              {/* Methods Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.methods.map(method => (
                    <div key={method.id} className="group bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-lg border border-gray-200 transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${getColorClasses(method.color)} flex items-center justify-center text-white text-xl`}>
                          {method.icon}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          method.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {method.available ? 'Available' : 'Coming Soon'}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{method.name}</h3>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{method.description}</p>
                      
                      <div className="mt-auto">
                        {method.available ? (
                          <Link 
                            to={`/method/${method.id}`} 
                            className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-semibold transition-all duration-300 transform group-hover:scale-105"
                          >
                            Use Calculator
                          </Link>
                        ) : (
                          <button className="w-full bg-gray-200 text-gray-500 py-3 rounded-lg font-semibold cursor-not-allowed">
                            Coming Soon
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No methods found</h3>
            <p className="text-gray-600">Try adjusting your search terms or select a different category</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MethodsPage