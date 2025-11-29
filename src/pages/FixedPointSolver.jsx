import React, { useState } from 'react'

const FixedPointSolver = () => {
    const [iterations, setIterations] = useState([])
    const [root, setRoot] = useState(null)
    const [initialGuess, setInitialGuess] = useState(1)
    const [tolerance, setTolerance] = useState(0.0001)
    const [maxIterations, setMaxIterations] = useState(50)
    const [isCalculated, setIsCalculated] = useState(false)
    
    const [equation, setEquation] = useState("6x³ − x − 1 = 0")
    const [gFunction, setGFunction] = useState("((x + 1) / 6)**(1/3)")
    const [customGFunction, setCustomGFunction] = useState("")

    const evaluateGFunction = (x, gFunc) => {
        try {
            const funcStr = gFunc.replace(/x/g, `(${x})`)
            const result = new Function('return ' + funcStr)()
            return result
        } catch (error) {
            throw new Error(`Error evaluating g(x): ${error.message}`)
        }
    }

    const defaultG = (x) => {
        return Math.cbrt((x + 1) / 6)
    }

    const solveFixedPoint = () => {
        let x = parseFloat(initialGuess)
        const tol = parseFloat(tolerance)
        const maxIter = parseInt(maxIterations)
        
        const iterationData = []
        let converged = false
        let finalRoot = null

        try {
            const currentGFunction = customGFunction.trim() !== "" ? customGFunction : gFunction
            
            for (let i = 0; i < maxIter; i++) {
                let xNew;
                if (customGFunction.trim() !== "") {
                    xNew = evaluateGFunction(x, currentGFunction)
                } else {
                    xNew = defaultG(x)
                }
                
                const error = Math.abs(xNew - x)
                
                iterationData.push({
                    iteration: i + 1,
                    x: x,
                    gx: xNew,
                    error: error
                })

                if (error < tol) {
                    converged = true
                    finalRoot = xNew
                    break
                }

                x = xNew
            }

            if (!converged) {
                finalRoot = x
            }

            setIterations(iterationData)
            setRoot(finalRoot)
            setIsCalculated(true)
        } catch (error) {
            alert(`Calculation Error: ${error.message}`)
        }
    }

    const resetCalculator = () => {
        setIterations([])
        setRoot(null)
        setIsCalculated(false)
        setEquation("6x³ − x − 1 = 0")
        setGFunction("((x + 1) / 6)**(1/3)")
        setCustomGFunction("")
        setInitialGuess(1)
        setTolerance(0.0001)
        setMaxIterations(50)
    }

    const equationTemplates = [
        {
            name: "Original Equation",
            equation: "6x³ − x − 1 = 0",
            gFunction: "((x + 1) / 6)**(1/3)",
            initialGuess: 1
        },
        {
            name: "x³ - 2x - 5 = 0",
            equation: "x³ - 2x - 5 = 0", 
            gFunction: "(2*x + 5)**(1/3)",
            initialGuess: 2
        },
        {
            name: "cos(x) - x = 0",
            equation: "cos(x) - x = 0",
            gFunction: "Math.cos(x)",
            initialGuess: 0.5
        },
        {
            name: "x² - 3 = 0",
            equation: "x² - 3 = 0",
            gFunction: "3/x",
            initialGuess: 1.5
        },
        {
            name: "eˣ - 3x = 0", 
            equation: "eˣ - 3x = 0",
            gFunction: "Math.exp(x)/3",
            initialGuess: 1
        }
    ]

    const applyTemplate = (template) => {
        setEquation(template.equation)
        setGFunction(template.gFunction)
        setCustomGFunction(template.gFunction)
        setInitialGuess(template.initialGuess)
        setIterations([])
        setRoot(null)
        setIsCalculated(false)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Fixed Point Iteration Solver
                    </h1>
                    <p className="text-xl text-gray-600">
                        Solve equations using iterative fixed point method with convergence analysis
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Input Section */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Equation Input */}
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="bg-blue-100 text-blue-600 p-2 rounded-lg">📝</span>
                                Equation Configuration
                            </h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">
                                        Equation f(x) = 0:
                                    </label>
                                    <input 
                                        type="text" 
                                        value={equation}
                                        onChange={(e) => setEquation(e.target.value)}
                                        placeholder="e.g., 6x³ − x − 1 = 0"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">
                                        Rearrange as x = g(x):
                                    </label>
                                    <input 
                                        type="text" 
                                        value={customGFunction}
                                        onChange={(e) => setCustomGFunction(e.target.value)}
                                        placeholder="e.g., ((x + 1) / 6)**(1/3) or Math.cos(x)"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <small className="text-gray-500 text-sm mt-1">
                                        JavaScript syntax: Use ** for power, Math.cos(), Math.sin(), Math.exp(), etc.
                                    </small>
                                </div>
                            </div>

                            {/* Quick Templates */}
                            <div className="mt-6">
                                <label className="block font-semibold text-gray-700 mb-3">
                                    Quick Templates:
                                </label>
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                                    {equationTemplates.map((template, index) => (
                                        <button
                                            key={index}
                                            onClick={() => applyTemplate(template)}
                                            className="bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-lg px-3 py-2 text-sm transition-all duration-200 hover:border-blue-300 text-left"
                                        >
                                            {template.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Parameters */}
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="bg-green-100 text-green-600 p-2 rounded-lg">⚙️</span>
                                Solver Parameters
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Initial Guess (x₀):</label>
                                    <input 
                                        type="number" 
                                        value={initialGuess} 
                                        onChange={(e) => setInitialGuess(e.target.value)}
                                        step="0.1"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Tolerance:</label>
                                    <input 
                                        type="number" 
                                        value={tolerance} 
                                        onChange={(e) => setTolerance(e.target.value)}
                                        step="0.0001"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Max Iterations:</label>
                                    <input 
                                        type="number" 
                                        value={maxIterations} 
                                        onChange={(e) => setMaxIterations(e.target.value)}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button 
                                onClick={solveFixedPoint}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                            >
                                🚀 Solve Equation
                            </button>
                            <button 
                                onClick={resetCalculator}
                                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300"
                            >
                                🔄 Reset Calculator
                            </button>
                        </div>
                    </div>

                    {/* Results Sidebar */}
                    <div className="space-y-6">
                        {/* Current Equation Display */}
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-lg p-6">
                            <h3 className="text-lg font-bold mb-3">Current Equation</h3>
                            <p className="text-xl font-semibold mb-2 bg-white/10 p-3 rounded-lg">
                                {equation}
                            </p>
                            <p className="text-sm opacity-90">
                                <strong>Iteration Formula:</strong> xₙ₊₁ = {customGFunction || gFunction}
                            </p>
                        </div>

                        {/* Results */}
                        {isCalculated && root !== null && (
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg p-6">
                                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                    ✅ Solution Found!
                                </h3>
                                <p className="text-2xl font-bold mb-2">x ≈ {root.toFixed(6)}</p>
                                <p className="text-sm opacity-90">
                                    Converged in {iterations.length} iterations
                                </p>
                            </div>
                        )}

                        {/* Instructions */}
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="bg-yellow-100 text-yellow-600 p-2 rounded-lg">📋</span>
                                How to Use
                            </h3>
                            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                                <li>Enter your equation as <strong>f(x) = 0</strong></li>
                                <li>Rearrange to <strong>x = g(x)</strong> form</li>
                                <li>Set initial parameters</li>
                                <li>Click solve to find the root</li>
                                <li>View iteration table for analysis</li>
                            </ol>
                        </div>
                    </div>
                </div>

                {/* Iteration Table */}
                {isCalculated && iterations.length > 0 && (
                    <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-gray-900 to-blue-900 px-6 py-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                📊 Iteration Process
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="p-4 text-left font-semibold text-gray-700">Iteration</th>
                                        <th className="p-4 text-left font-semibold text-gray-700">xₙ</th>
                                        <th className="p-4 text-left font-semibold text-gray-700">xₙ₊₁ = g(xₙ)</th>
                                        <th className="p-4 text-left font-semibold text-gray-700">Error |xₙ₊₁ - xₙ|</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {iterations.map((item, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 text-gray-600 font-medium">{item.iteration}</td>
                                            <td className="p-4 text-gray-700">{item.x.toFixed(6)}</td>
                                            <td className="p-4 text-gray-700">{item.gx.toFixed(6)}</td>
                                            <td className={`p-4 font-medium ${
                                                item.error < tolerance ? 'text-green-600' : 'text-gray-700'
                                            }`}>
                                                {item.error.toFixed(6)}
                                                {item.error < tolerance && ' ✓'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default FixedPointSolver