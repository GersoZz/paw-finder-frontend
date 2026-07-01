import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        Paw Finder
      </Link>
      <div className={styles.links}>
        <Link to="/">Inicio</Link>
        <Link to="/search">Buscar</Link>
        <Link to="/sightings/new">Reportar avistamiento</Link>
        <Link to="/alerts">Alertas</Link>
        <Link to="/reports/new">Crear reporte</Link>
        <Link to="/login">Entrar</Link>
        <Link to="/register">Registrarse</Link>
      </div>
    </nav>
  )
}

export default Navbar
