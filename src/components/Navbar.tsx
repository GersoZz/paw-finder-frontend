import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import styles from './Navbar.module.css'

function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        Paw Finder
      </Link>
      <div className={styles.links}>
        <Link to="/">Inicio</Link>
        <Link to="/search">Buscar</Link>
        <Link to="/sightings/new">Reportar avistamiento</Link>
        {isAuthenticated ? (
          <>
            <Link to="/alerts">Alertas</Link>
            <Link to="/reports/new">Crear reporte</Link>
            <button type="button" onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Entrar</Link>
            <Link to="/register">Registrarse</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
