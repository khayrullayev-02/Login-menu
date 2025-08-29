"use client"

import { useState } from "react"
import AuthForm from "./components/AuthForm"
import "./App.css"

function App() {
  const [darkMode, setDarkMode] = useState(true)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleDarkMode}
          className={`p-2 rounded-lg transition-all duration-300 ${
            darkMode ? "bg-gray-800 text-cyan-400 hover:bg-gray-700" : "bg-white text-gray-800 hover:bg-gray-200"
          }`}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <AuthForm darkMode={darkMode} />
      </div>
    </div>
  )
}

export default App
