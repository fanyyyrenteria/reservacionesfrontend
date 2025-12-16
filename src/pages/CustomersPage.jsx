import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getClientesRequest, searchClienteRequest } from "../api/reservaciones";
import { toast } from "react-toastify";

function CustomersPage() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    try {
      setLoading(true);
      const res = await getClientesRequest();
      setClientes(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Error al cargar los clientes");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadClientes();
      return;
    }

    try {
      setLoading(true);
      const res = await searchClienteRequest(searchTerm);
      setClientes(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Error al buscar clientes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-blue-400 to-indigo-400 p-3 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Mejorado */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-t-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/admin/panel')}
              className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver
            </button>
            <div className="flex-1 text-center">
              <div className="flex items-center justify-center gap-3">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h1 className="text-3xl font-bold text-white tracking-wide">
                  Gestión de Clientes
                </h1>
              </div>
              <p className="text-blue-100 text-sm mt-2">Administra y busca clientes registrados</p>
            </div>
            <div className="w-32"></div>
          </div>
        </div>

        {/* Contenedor principal */}
        <div className="bg-white rounded-b-2xl shadow-2xl p-8">
          {/* Barra de búsqueda mejorada */}
          <div className="mb-6">
            <div className="flex gap-4 items-center">
              <div className="flex-1 relative">
                <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar por nombre, teléfono o correo electrónico..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition text-gray-900 font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Buscar
              </button>
              {searchTerm && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    loadClientes();
                  }}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-4 rounded-xl font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          {/* Tabla de clientes mejorada */}
          <div className="overflow-x-auto rounded-xl border-2 border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="bg-linear-to-r from-gray-100 to-gray-50 border-b-2 border-gray-300">
                  <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Nombre</th>
                  <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Teléfono</th>
                  <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Correo electrónico</th>
                  <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Rol</th>
                  <th className="text-center py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Fecha Registro</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
                        <p className="text-gray-600 font-semibold">Cargando clientes...</p>
                      </div>
                    </td>
                  </tr>
                ) : clientes.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="text-gray-600 font-semibold text-lg">No se encontraron clientes</p>
                        {searchTerm && (
                          <p className="text-gray-500 text-sm">Intenta con otro término de búsqueda</p>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  clientes.map((cliente) => (
                    <tr key={cliente._id} className="border-b border-gray-200 hover:bg-linear-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                      <td className="py-4 px-6 font-bold text-gray-900 text-base">{cliente.nombre || "N/A"}</td>
                      <td className="py-4 px-6 font-semibold text-gray-800 text-base">{cliente.telefono || "N/A"}</td>
                      <td className="py-4 px-6 font-semibold text-gray-800 text-base">{cliente.email}</td>
                      <td className="py-4 px-6">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${
                          cliente.role === "admin" 
                            ? "bg-linear-to-r from-purple-500 to-purple-600 text-white" 
                            : "bg-linear-to-r from-blue-500 to-blue-600 text-white"
                        }`}>
                          {cliente.role || "cliente"}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="font-semibold text-gray-800 text-base">
                          {cliente.createdAt ? new Date(cliente.createdAt).toLocaleDateString('es-ES') : "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Contador de resultados */}
          {!loading && clientes.length > 0 && (
            <div className="mt-6 text-center">
              <p className="text-gray-600 font-semibold">
                Mostrando <span className="text-blue-600 font-bold">{clientes.length}</span> {clientes.length === 1 ? 'cliente' : 'clientes'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomersPage;
