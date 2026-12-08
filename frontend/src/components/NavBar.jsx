import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function NavBar() {
  const { user, logout } = useAuth()

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Parcel Portal
      </Link>
      <nav aria-label="Main navigation">
        {user ? (
          <>
            <Link to="/book">Book a parcel</Link>
            <Link to="/parcels">My parcels</Link>
            {user.role === 'agent' && <Link to="/agent">Agent panel</Link>}
            <button className="link-button" onClick={logout} type="button">
              Sign out
            </button>
          </>
        ) : (
          <Link to="/login">Sign in</Link>
        )}
      </nav>
    </header>
  )
}

export default NavBar
