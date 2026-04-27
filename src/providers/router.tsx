import { createBrowserRouter } from 'react-router-dom'
import { LoginPage } from '../components/Auth/Login'
import { RegisterPage } from '../components/Auth/Register'
import { ArtworksPage } from '../components/Artwork/Artwork'

// const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
//   const token = localStorage.getItem("token");
//   return token ? children : <Navigate to="/login" />;
// };

export const router = createBrowserRouter([
  { path: '/login', element:  <LoginPage />  },
  { path: '/register', element: <RegisterPage /> },
  { path: '/all', element: <ArtworksPage /> },
])