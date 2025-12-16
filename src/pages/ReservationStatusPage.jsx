import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { 
  getReservacionesByUserRequest, 
  getNotificacionesByUserRequest,
  cancelarReservacionRequest 
} from "../api/reservaciones";
import { toast } from "react-toastify";

function ReservationStatusPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reservaciones, setReservaciones] = useState([]);
  const [notificaciones, setNotificaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("reservaciones"); // reservaciones, notificaciones

  useEffect(() => {
    if (user?.id) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [resReservaciones, resNotificaciones] = await Promise.all([
        getReservacionesByUserRequest(user.id),
        getNotificacionesByUserRequest(user.id)
      ]);
      setReservaciones(resReservaciones.data);
      setNotificaciones(resNotificaciones.data);
    } catch (error) {
      console.error(error);
      toast.error("Error al cargar la información");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (id) => {
    if (!window.confirm("¿Estás seguro de cancelar esta reservación?")) {
      return;
    }
    
    try {
      await cancelarReservacionRequest(id);
      toast.success("Reservación cancelada");
      loadData();
    } catch (error) {
      console.error(error);
      toast.error("Error al cancelar la reservación");
    }
  };

  const getStatusBadge = (estado) => {
    const badges = {
      pendiente: "bg-yellow-500",
      confirmada: "bg-green-500",
      rechazada: "bg-red-500",
      cancelada: "bg-gray-500",
      ocupada: "bg-blue-500",
    };
    return badges[estado] || "bg-gray-400";
  };

  const getTipoNotificacionIcon = (tipo) => {
    if (tipo === "confirmacion") return "✓";
    if (tipo === "rechazo") return "✗";
    return "ℹ";
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-400 to-blue-300 p-3 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-blue-200 rounded-t-lg p-3 sm:p-4 shadow-md flex items-center justify-between gap-2">
          <button
            onClick={() => navigate('/user-main')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 sm:px-4 rounded-lg shadow transition flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">Volver</span>
          </button>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 flex-1 text-center">
            Mis Reservaciones
          </h1>
          <div className="w-16 sm:w-24"></div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-gray-300 flex">
          <button
            onClick={() => setActiveTab("reservaciones")}
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 font-semibold transition text-sm sm:text-base ${
              activeTab === "reservaciones"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Reservaciones
          </button>
          <button
            onClick={() => setActiveTab("notificaciones")}
            className={`flex-1 py-3 px-6 font-semibold transition relative ${
              activeTab === "notificaciones"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Notificaciones
            {notificaciones.length > 0 && (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notificaciones.length}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-lg shadow-xl p-6">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Cargando...</p>
            </div>
          ) : activeTab === "reservaciones" ? (
            // Tab Reservaciones
            reservaciones.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">No tienes reservaciones activas</p>
                <Link
                  to="/reservaciones/mapa"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold inline-block transition"
                >
                  Hacer una reservación
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {reservaciones.map((reservacion) => (
                  <div
                    key={reservacion._id}
                    className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-800 mb-2">
                          Mesa {reservacion.id_mesa?.numero_mesa || "N/A"}
                        </h3>
                        <div className="space-y-1 text-gray-700">
                          <p>
                            <span className="font-semibold">Fecha:</span> {reservacion.fecha}
                          </p>
                          <p>
                            <span className="font-semibold">Hora:</span> {reservacion.hora}
                          </p>
                          <p>
                            <span className="font-semibold">Comensales:</span> {reservacion.comensales || 1}
                          </p>
                          <p>
                            <span className="font-semibold">Capacidad mesa:</span> {reservacion.id_mesa?.capacidad || "N/A"} personas
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3">
                        <span
                          className={`px-4 py-2 rounded-full text-white text-sm font-semibold ${getStatusBadge(
                            reservacion.estado
                          )}`}
                        >
                          {reservacion.estado}
                        </span>
                        {(reservacion.estado === "pendiente" || reservacion.estado === "confirmada") && (
                          <button
                            onClick={() => handleCancelar(reservacion._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                          >
                            Cancelar
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // Tab Notificaciones
            notificaciones.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No tienes notificaciones</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notificaciones.map((notificacion) => (
                  <div
                    key={notificacion._id}
                    className={`border-l-4 p-4 rounded-lg ${
                      notificacion.tipo === "confirmacion"
                        ? "border-green-500 bg-green-50"
                        : notificacion.tipo === "rechazo"
                        ? "border-red-500 bg-red-50"
                        : "border-blue-500 bg-blue-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">
                        {getTipoNotificacionIcon(notificacion.tipo)}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium">{notificacion.mensaje}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {new Date(notificacion.fecha_envio).toLocaleString("es-ES")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default ReservationStatusPage;
