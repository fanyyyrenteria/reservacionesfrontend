import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ReservacionProvider } from "./context/ReservacionContext";
import UserMainPage from "./pages/UserMainPage";
import AdminPanelPage from "./pages/AdminPanelPage";
import TableMapPage from "./pages/TableMapPage";
import CustomersPage from "./pages/CustomersPage";
import ReservationDetailsPage from "./pages/ReservationDetailsPage";
import AboutPage from "./pages/AboutPage";
import ReservationStatusPage from "./pages/ReservationStatusPage";
import ReservationsManagementPage from "./pages/ReservationsManagementPage";
import AdminTablesStatusPage from "./pages/AdminTablesStatusPage";

// Componente para controlar la visibilidad del Navbar
function Layout({ children }) {
  const location = useLocation();
  const hideNavbarRoutes = [
    '/user-main',
    '/admin/panel',
    '/reservaciones/mapa',
    '/admin/mesas',
    '/admin/clientes',
    '/admin/reservar',
    '/admin/reservaciones',
    '/reservaciones/estatus',
    '/sobre-nosotros'
  ];
  
  const shouldHideNavbar = hideNavbarRoutes.some(route => 
    location.pathname.startsWith(route)
  ) || location.pathname.includes('/reservaciones/detalles');

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        limit={3}
        hideProgressBar={false}
        theme="light"
      />
      {children}
    </>
  );
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Seccion de rutas protegidas */}
        <Route element={<ProtectedRoute />}>
          {/* Rutas de Reservaciones - Usuario */}
          <Route path="/user-main" element={<UserMainPage />} />
          <Route path="/reservaciones/estatus" element={<ReservationStatusPage />} />
          <Route path="/reservaciones/mapa" element={<TableMapPage />} />
          <Route path="/sobre-nosotros" element={<AboutPage />} />
          
          {/* Rutas de Reservaciones - Admin */}
          <Route path="/admin/panel" element={<AdminPanelPage />} />
          <Route path="/admin/mesas" element={<AdminTablesStatusPage />} />
          <Route path="/admin/clientes" element={<CustomersPage />} />
          <Route path="/admin/reservaciones" element={<ReservationsManagementPage />} />
          <Route path="/admin/reservar" element={<TableMapPage />} />
          <Route path="/reservaciones/detalles/:mesaId" element={<ReservationDetailsPage />} />
        </Route>
        {/*Ruta 404 para rutas no existentes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <ReservacionProvider>
        <BrowserRouter>
          <main className="min-h-screen">
            <AppRoutes />
          </main>
        </BrowserRouter>
      </ReservacionProvider>
    </AuthProvider>
  );
}

export default App;
