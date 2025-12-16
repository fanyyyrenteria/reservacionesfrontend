import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function UserMainPage() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
    setTimeout(() => {
      navigate('/');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-400 to-blue-300 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-blue-200 rounded-t-lg p-4 shadow-md">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Restaurante &quot;El Titanic&quot;
            </h1>
            <div className="text-right">
              <p className="text-sm text-gray-700">Bienvenido: {user?.nombre || "Usuario"}</p>
              <button 
                onClick={handleLogout}
                className="text-xs text-blue-800 hover:underline cursor-pointer bg-transparent border-none"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-blue-300 p-12">
          <div className="flex justify-center gap-8 mb-16">
            {/* Botón Estatus */}
            <Link
              to="/reservaciones/estatus"
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-12 px-16 rounded-3xl shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
            >
              <span className="text-2xl">Estatus</span>
            </Link>

            {/* Botón Sobre Nosotros */}
            <Link
              to="/sobre-nosotros"
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-12 px-12 rounded-3xl shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
            >
              <span className="text-2xl">Sobre nosotros</span>
            </Link>

            {/* Botón Reservar Mesa */}
            <Link
              to="/reservaciones/mapa"
              className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-12 px-12 rounded-3xl shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
            >
              <span className="text-2xl">Reservar<br />mesa</span>
            </Link>
          </div>

          {/* Logo Teams en la esquina */}
          <div className="flex justify-end">
            <div className="bg-gray-100 p-3 rounded-lg shadow">
              <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserMainPage;
