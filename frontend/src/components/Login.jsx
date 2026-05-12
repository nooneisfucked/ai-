import React, { useState } from 'react'
import Chatbot from './Chatbot'
import "./Login.css"
const Login = () => {
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const correctPassword = 'admin123'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === correctPassword) {
      setIsLoggedIn(true)
    } else {
      alert('Wrong password')
      setPassword('')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2 className="login-title">Enter Password</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              autoFocus
            />
            <button type="submit" className="login-button">
              Submit
            </button>
          </form>
        </div>
      </div>
    )
  }

  return <Chatbot />
}

export default Login