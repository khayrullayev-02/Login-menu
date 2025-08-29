"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const AuthForm = ({ darkMode }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Admin credentials (in real app, this would be handled securely)
  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123",
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (isLogin) {
      // Login logic
      if (formData.username === ADMIN_CREDENTIALS.username && formData.password === ADMIN_CREDENTIALS.password) {
        setMessage("Login successful! Welcome Admin.")
      } else {
        setMessage("Invalid credentials. Please try again.")
      }
    } else {
      // Register logic - always deny
      setMessage("Siz ro'yxatdan o'ta olmaysiz. Admin bilan bog'laning.")
    }

    setIsLoading(false)
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setMessage("")
    setFormData({ username: "", password: "" })
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative p-8 rounded-2xl backdrop-blur-sm ${darkMode ? "bg-gray-800/50" : "bg-white/80"} shadow-2xl`}
      style={{
        border: `2px solid ${isLogin ? "#06b6d4" : "#ec4899"}`,
        boxShadow: `0 0 30px ${isLogin ? "#06b6d4" : "#ec4899"}40`,
      }}
    >
      {/* Animated border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-20 animate-pulse"
        style={{
          background: `linear-gradient(45deg, ${isLogin ? "#06b6d4" : "#ec4899"}, transparent, ${isLogin ? "#06b6d4" : "#ec4899"})`,
        }}
      />

      <div className="relative z-10 w-80">
        {/* Header */}
        <motion.h2
          key={isLogin ? "signin" : "signup"}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={`text-3xl font-bold text-center mb-8 ${darkMode ? "text-cyan-400" : "text-cyan-600"}`}
          style={{
            textShadow: `0 0 10px ${isLogin ? "#06b6d4" : "#ec4899"}`,
          }}
        >
          {isLogin ? "Sign In" : "Sign Up"}
        </motion.h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white focus:border-cyan-400 focus:shadow-cyan-glow"
                  : "bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
              }`}
              style={{
                boxShadow: formData.username ? `0 0 10px #06b6d440` : "none",
              }}
              placeholder="Enter your username"
              required
            />
          </motion.div>

          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
              Enter Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white focus:border-cyan-400"
                  : "bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
              }`}
              style={{
                boxShadow: formData.password ? `0 0 10px #06b6d440` : "none",
              }}
              placeholder="••••••"
              required
            />
          </motion.div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full py-3 rounded-lg font-semibold text-black transition-all duration-300 ${
              isLoading ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg"
            }`}
            style={{
              background: isLogin ? "#06b6d4" : "#ec4899",
              boxShadow: `0 0 20px ${isLogin ? "#06b6d4" : "#ec4899"}60`,
            }}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                Loading...
              </div>
            ) : isLogin ? (
              "Login"
            ) : (
              "Sign Up"
            )}
          </motion.button>
        </form>

        {/* Message */}
        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-4 p-3 rounded-lg text-center text-sm ${
                message.includes("successful")
                  ? darkMode
                    ? "bg-green-900/50 text-green-400"
                    : "bg-green-100 text-green-800"
                  : darkMode
                    ? "bg-red-900/50 text-red-400"
                    : "bg-red-100 text-red-800"
              }`}
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-between items-center mt-6"
        >
          <button
            type="button"
            className={`text-sm transition-colors duration-300 ${
              darkMode ? "text-gray-400 hover:text-gray-300" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Forgot Password?
          </button>

          <button
            type="button"
            onClick={toggleMode}
            className={`text-sm font-medium transition-all duration-300 ${
              darkMode ? "text-cyan-400 hover:text-cyan-300" : "text-cyan-600 hover:text-cyan-700"
            }`}
            style={{
              textShadow: `0 0 5px ${isLogin ? "#ec4899" : "#06b6d4"}`,
            }}
          >
            {isLogin ? "SignUp" : "SignIn"}
          </button>
        </motion.div>

        {/* GitHub Icon */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-4 left-4"
        >
          <div className={`p-2 rounded-full ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
            <svg
              className={`w-5 h-5 ${darkMode ? "text-white" : "text-gray-800"}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </div>
        </motion.div> */}
      </div>
    </motion.div>
  )
}

export default AuthForm
