import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main>
        <AppRoutes />
      </main>
    </AuthProvider>
  )
}

export default App
