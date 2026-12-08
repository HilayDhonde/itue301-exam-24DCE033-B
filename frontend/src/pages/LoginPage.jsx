import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [role, setRole] = useState('customer')

  if (user) {
    return <Navigate to="/book" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    login(name.trim(), role)
    navigate(role === 'agent' ? '/agent' : '/book')
  }

  return (
    <section className="panel narrow-panel">
      <h1>Sign in</h1>
      <p>Enter your name to continue to the parcel portal.</p>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
            required
            value={name}
          />
        </label>
        <label>
          Account type
          <select onChange={(event) => setRole(event.target.value)} value={role}>
            <option value="customer">Customer</option>
            <option value="agent">Agent</option>
          </select>
        </label>
        <button type="submit">Continue</button>
      </form>
    </section>
  )
}

export default LoginPage
