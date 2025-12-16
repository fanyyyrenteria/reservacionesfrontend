import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminPanelPage() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
    setTimeout(() => {
      navigate('/');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-300 to-blue-200 py-4 px-4 sm:py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Mejorado */}
        <div className="bg-linear-to-r from-blue-100 to-blue-50 rounded-2xl p-4 sm:p-6 shadow-lg mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Restaurante &quot;El Titanic&quot;
            </h1>
            <div className="text-left sm:text-right w-full sm:w-auto">
              <p className="text-xs sm:text-sm text-gray-700 font-medium">Atendido por: {user?.nombre || "Maggie Espinoza"}</p>
              <button 
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-gray-800 font-medium transition flex items-center gap-1 ml-auto mt-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-blue-200 rounded-2xl shadow-lg p-6 sm:p-10 md:p-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-10 max-w-3xl mx-auto">
            {/* Botón Mesas */}
            <Link
              to="/admin/mesas"
              className="bg-linear-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-10 sm:py-12 md:py-16 px-8 sm:px-10 md:px-12 rounded-2xl sm:rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <span className="text-2xl sm:text-2xl md:text-3xl">Mesas</span>
            </Link>

            {/* Botón Clientes */}
            <Link
              to="/admin/clientes"
              className="bg-linear-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-16 px-12 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <span className="text-3xl">Clientes</span>
            </Link>

            {/* Botón Reservaciones */}
            <Link
              to="/admin/reservaciones"
              className="bg-linear-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-16 px-12 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <span className="text-3xl">Reservaciones</span>
            </Link>

            {/* Botón Reservar Mesas */}
            <Link
              to="/admin/reservar"
              className="bg-linear-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-16 px-12 rounded-3xl shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <span className="text-3xl text-center leading-tight">Reservar<br />mesas</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanelPage;
