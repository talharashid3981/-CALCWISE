// pages/HomePage.jsx
import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const featuredMethods = [
    {
      id: 'fixed-point',
      name: 'Fixed Point Iteration',
      description: 'Solve equations using iterative fixed point method with convergence analysis',
      icon: '🔄',
      available: true,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'bisection',
      name: 'Bisection Method',
      description: 'Find roots using reliable interval halving technique',
      icon: '⚖️',
      available: false,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'newton-raphson',
      name: 'Newton-Raphson',
      description: 'Fast convergence root finding with derivative support',
      icon: '🎯',
      available: false,
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 'gauss-elimination',
      name: 'Gauss Elimination',
      description: 'Solve system of linear equations efficiently',
      icon: '🔢',
      available: false,
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  const stats = [
    { number: '15+', label: 'Numerical Methods' },
    { number: '99.9%', label: 'Accuracy' },
    { number: '24/7', label: 'Availability' },
    { number: '5k+', label: 'Users' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Advanced <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Numerical Methods</span> Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Professional computational tools for students, engineers, and researchers. 
              Solve complex mathematical problems with precision and clarity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/methods" 
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
              >
                Explore All Methods
              </Link>
              <Link 
                to="/fixed-point" 
                className="border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 backdrop-blur-sm"
              >
                Try Fixed Point Solver
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Methods */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Computational Methods</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive suite of numerical analysis tools designed for accuracy and efficiency
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {featuredMethods.map((method) => (
              <div key={method.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${method.gradient}`}></div>
                <div className="p-6">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{method.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{method.description}</p>
                  {method.available ? (
                    <Link 
                      to={`/method/${method.id}`} 
                      className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 group-hover:shadow-lg"
                    >
                      Use Calculator
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ) : (
                    <button className="w-full bg-gray-100 text-gray-400 px-6 py-3 rounded-lg font-semibold cursor-not-allowed">
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose CALCWISE?</h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              Experience the next generation of numerical computation platforms
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🎓',
                title: 'Academic Excellence',
                description: 'Step-by-step solutions with detailed explanations for educational purposes'
              },
              {
                icon: '⚡',
                title: 'High Performance',
                description: 'Optimized algorithms for fast and accurate computational results'
              },
              {
                icon: '🔬',
                title: 'Research Grade',
                description: 'Professional tools suitable for academic research and engineering applications'
              },
              {
                icon: '🌐',
                title: 'Accessible',
                description: 'Cloud-based platform accessible from any device, anywhere'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-blue-200 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage