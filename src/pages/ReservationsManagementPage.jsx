import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  getReservacionesPendientesRequest,
  getReservacionesRequest,
  confirmarReservacionRequest,
  rechazarReservacionRequest 
} from "../api/reservaciones";
import { toast } from "react-toastify";

function ReservationsManagementPage() {
  const navigate = useNavigate();
  const [reservaciones, setReservaciones] = useState([]);
  const [filter, setFilter] = useState("pendientes"); // pendientes, todas, confirmadas
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReservaciones();
  }, [filter]);

  const loadReservaciones = async () => {
    try {
      setLoading(true);
      let data = [];
      
      if (filter === "pendientes") {
        // Obtener solo las pendientes 
        const res = await getReservacionesPendientesRequest();
        data = res.data;
        console.log("Reservaciones pendientes:", data);
      } else if (filter === "confirmadas") {
        // Obtener todas y filtrar solo las confirmadas
        const res = await getReservacionesRequest();
        data = res.data.filter(r => r.estado === "confirmada");
        console.log("Reservaciones confirmadas:", data);
      } else if (filter === "rechazadas") {
        // Obtener todas y filtrar solo las rechazadas
        const res = await getReservacionesRequest();
        data = res.data.filter(r => r.estado === "rechazada");
        console.log("Reservaciones rechazadas:", data);
      } else {
        // Mostrar todas sin filtrar
        const res = await getReservacionesRequest();
        data = res.data;
        console.log("Todas las reservaciones:", data);
      }
      
      setReservaciones(data);
    } catch (error) {
      console.error(error);
      // El error se maneja silenciosamente
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmar = async (id) => {
    try {
      await confirmarReservacionRequest(id);
      toast.success("Reservación confirmada");
      loadReservaciones();
    } catch (error) {
      console.error(error);
      toast.error("Error al confirmar la reservación");
    }
  };

  const handleRechazar = async (id) => {
    try {
      await rechazarReservacionRequest(id);
      toast.success("Reservación rechazada");
      loadReservaciones();
    } catch (error) {
      console.error(error);
      toast.error("Error al rechazar la reservación");
    }
  };

  const getEstadoBadgeClass = (estado) => {
    switch (estado) {
      case "pendiente":
        return "bg-yellow-500 text-white";
      case "confirmada":
        return "bg-green-500 text-white";
      case "rechazada":
        return "bg-red-500 text-white";
      case "cancelada":
        return "bg-gray-500 text-white";
      default:
        return "bg-blue-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-blue-400 to-indigo-400 p-3 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header con diseño mejorado */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-t-2xl p-4 sm:p-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver
            </button>
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <h1 className="text-3xl font-bold text-white tracking-wide">
                Gestión de Reservaciones
              </h1>
            </div>
            <div className="w-24"></div>
          </div>
        </div>

        {/* Filtros con diseño mejorado */}
        <div className="bg-linear-to-r from-gray-50 to-gray-100 p-6 flex gap-4 justify-center border-b border-gray-300 shadow-lg">
          <button
            onClick={() => setFilter("pendientes")}
            className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
              filter === "pendientes"
                ? "bg-linear-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-500/50 ring-4 ring-yellow-300"
                : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-300"
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pendientes
            </span>
          </button>
          <button
            onClick={() => setFilter("confirmadas")}
            className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
              filter === "confirmadas"
                ? "bg-linear-to-r from-green-500 to-emerald-500 text-white shadow-green-500/50 ring-4 ring-green-300"
                : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-300"
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Confirmadas
            </span>
          </button>
          <button
            onClick={() => setFilter("todas")}
            className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg ${
              filter === "todas"
                ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-blue-500/50 ring-4 ring-blue-300"
                : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-300"
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Todas
            </span>
          </button>
        </div>

        {/* Tabla de reservaciones con diseño mejorado */}
        <div className="bg-white rounded-b-2xl shadow-2xl p-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg font-semibold">Cargando reservaciones...</p>
            </div>
          ) : reservaciones.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-gray-600 text-lg font-semibold">No hay reservaciones para mostrar</p>
              <p className="text-gray-500 text-sm mt-2">Las reservaciones {filter !== "todas" ? `${filter}` : ""} aparecerán aquí</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-linear-to-r from-gray-100 to-gray-50">
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Cliente</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Teléfono</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Mesa</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Fecha</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Hora</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Comensales</th>
                    <th className="text-left py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Estado</th>
                    <th className="text-center py-4 px-6 text-gray-800 font-bold text-sm uppercase tracking-wide">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reservaciones.map((reservacion) => (
                    <tr key={reservacion._id} className="border-b border-gray-200 hover:bg-linear-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-bold text-gray-900 text-base">{reservacion.id_usuario?.nombre || "N/A"}</p>
                          <p className="text-sm text-gray-600 mt-1">{reservacion.id_usuario?.email || ""}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-gray-800 text-base">
                          {reservacion.id_usuario?.telefono || "N/A"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-2 font-bold text-blue-700 text-base bg-blue-100 px-3 py-1 rounded-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Mesa {reservacion.id_mesa?.numero_mesa || "N/A"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-gray-800 text-base">{reservacion.fecha}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-gray-800 text-base">{reservacion.hora}</span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center gap-1 font-bold text-gray-800 text-base">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          {reservacion.comensales || 1}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${getEstadoBadgeClass(reservacion.estado)}`}>
                          {reservacion.estado}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {reservacion.estado === "pendiente" ? (
                          <div className="flex gap-3 justify-center">
                            <button
                              onClick={() => handleConfirmar(reservacion._id)}
                              className="bg-linear-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50 flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Confirmar
                            </button>
                            <button
                              onClick={() => handleRechazar(reservacion._id)}
                              className="bg-linear-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/50 flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Rechazar
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            {reservacion.estado === "confirmada" ? (
                              <span className="inline-flex items-center gap-2 text-green-700 font-bold text-base bg-green-100 px-4 py-2 rounded-lg">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Confirmada
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-2 text-red-700 font-bold text-base bg-red-100 px-4 py-2 rounded-lg">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Rechazada
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReservationsManagementPage;
