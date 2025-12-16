import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useReservaciones } from "../context/ReservacionContext";
import { toast } from "react-toastify";

function AdminTablesStatusPage() {
  const navigate = useNavigate();
  const { 
    mesas, 
    reservaciones, 
    getMesas, 
    getReservaciones, 
    getMesaStatus,
    actualizarEstadoMesa,
    liberarMesa 
  } = useReservaciones();
  const [selectedMesa, setSelectedMesa] = useState(null);
  const [reservacionInfo, setReservacionInfo] = useState(null);

  useEffect(() => {
    loadData();
    // Recargar datos cada 30 segundos para mantener actualizado
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    await getMesas();
    await getReservaciones();
  };

  const handleMesaClick = async (mesa) => {
    // Recargar datos para asegurar información actualizada
    await loadData();
    
    const status = getMesaStatus(mesa._id);
    
    // Buscar la reservación activa de esta mesa (confirmada, pendiente o cualquier estado activo)
    const reservacion = reservaciones.find(
      r => r.id_mesa?._id === mesa._id && 
      (r.estado === 'confirmada' || r.estado === 'pendiente')
    );
    
    console.log("Mesa clickeada:", mesa.numero_mesa, "Estado:", status);
    console.log("Reservación encontrada:", reservacion);
    console.log("Todas las reservaciones:", reservaciones);
    
    setSelectedMesa(mesa);
    setReservacionInfo(reservacion || null);
  };

  const handleCambiarEstado = async (nuevoEstado) => {
    if (!selectedMesa) return;
    
    await actualizarEstadoMesa(selectedMesa._id, nuevoEstado);
    await loadData();
    
    // Actualizar la info de la mesa seleccionada
    handleMesaClick(selectedMesa);
  };

  const handleLiberarMesa = async () => {
    if (!selectedMesa) return;
    
    await liberarMesa(selectedMesa._id);
    await loadData();
    
    // Actualizar la info de la mesa seleccionada
    handleMesaClick(selectedMesa);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "disponible":
        return "bg-gradient-to-br from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600";
      case "reservada":
        return "bg-gradient-to-br from-blue-400 to-blue-500";
      case "ocupada":
        return "bg-gradient-to-br from-red-400 to-red-500";
      case "en_espera":
      case "en_caja":
        return "bg-gradient-to-br from-green-400 to-green-500";
      default:
        return "bg-gradient-to-br from-gray-400 to-gray-500";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "disponible":
        return "Disponible";
      case "reservada":
        return "Reservada";
      case "ocupada":
        return "Ocupada";
      case "en_espera":
      case "en_caja":
        return "En caja";
      default:
        return "Desconocido";
    }
  };

  const renderMesas = () => {
    return mesas.map((mesa, index) => {
      const status = getMesaStatus(mesa._id);
      const colorClass = getStatusColor(status);
      
      // Posiciones mejoradas con mejor espaciado - 4 filas de 5 mesas
      let position = {};
      const num = mesa.numero_mesa;
      
      if (num <= 5) {
        // Fila 1
        position = {
          top: "15%",
          left: `${15 + (num - 1) * 16}%`
        };
      } else if (num <= 10) {
        // Fila 2
        position = {
          top: "35%",
          left: `${15 + (num - 6) * 16}%`
        };
      } else if (num <= 15) {
        // Fila 3
        position = {
          top: "55%",
          left: `${15 + (num - 11) * 16}%`
        };
      } else if (num <= 20) {
        // Fila 4
        position = {
          top: "75%",
          left: `${15 + (num - 16) * 16}%`
        };
      }

      return (
        <div
          key={mesa._id}
          className={`absolute ${colorClass} rounded-2xl cursor-pointer hover:scale-110 transition-all duration-200 flex flex-col items-center justify-center text-white font-bold shadow-xl ${
            selectedMesa?._id === mesa._id ? 'ring-4 ring-purple-500 ring-offset-2' : ''
          }`}
          style={{
            ...position,
            width: "70px",
            height: "70px"
          }}
          onClick={() => handleMesaClick(mesa)}
          title={`Mesa ${mesa.numero_mesa} - ${getStatusText(status)}`}
        >
          <div className="text-2xl font-bold">{mesa.numero_mesa}</div>
          <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-0.5 rounded-full">
            {mesa.capacidad}p
          </div>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-500 via-purple-400 to-indigo-400 p-3 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Mejorado */}
        <div className="bg-linear-to-r from-purple-100 via-white to-blue-100 rounded-2xl p-6 shadow-2xl mb-6 border-2 border-purple-200">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/admin/panel')}
              className="bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver
            </button>
            <div className="flex-1 text-center">
              <div className="flex items-center justify-center gap-3 mb-2">
                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h1 className="text-3xl font-bold text-gray-800">
                  Panel de Control - Administrador
                </h1>
              </div>
              <p className="text-sm text-gray-600">Gestión en tiempo real del estado de las mesas</p>
            </div>
            <div className="w-32"></div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Mapa del restaurante mejorado */}
          <div className="flex-1 bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl shadow-2xl p-8 relative border-2 border-gray-200" style={{ minHeight: "650px" }}>
            {/* Título del mapa */}
            <div className="absolute top-6 left-8 z-10">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Plano del Restaurante
              </h3>
            </div>

            {/* Terraza mejorada */}
            <div className="absolute left-8 top-24 w-24 h-96 border-2 border-green-600 rounded-xl flex flex-col items-center 
            justify-center text-sm text-green-700 bg-linear-to-br from-green-50 to-green-100 font-bold shadow-lg">
              <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
              </svg>
              TERRAZA
            </div>

            {/* Área de mesas */}
            {renderMesas()}

            {/* WC Femenino mejorado */}
            <div className="absolute right-8 top-24 w-24 h-32 border-2 border-pink-400 rounded-xl 
            flex flex-col items-center justify-center text-xs bg-linear-to-br from-pink-50 to-pink-100 font-bold text-pink-700 shadow-lg">
              <svg className="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
              </svg>
              WC<br/>DAMAS
            </div>

            {/* WC Masculino mejorado */}
            <div className="absolute right-8 top-64 w-24 h-32 border-2 border-blue-400 rounded-xl flex 
            flex-col items-center justify-center text-xs bg-linear-to-br from-blue-50 to-blue-100 font-bold text-blue-700 shadow-lg">
              <svg className="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
              </svg>
              WC<br/>CABALLEROS
            </div>

            {/* Caja mejorada */}
            <div className="absolute left-36 bottom-8 w-28 h-16 border-2 border-gray-700 rounded-xl 
            flex items-center justify-center text-sm font-bold bg-linear-to-br from-gray-200 to-gray-300 text-gray-800 shadow-lg">
              💰 CAJA
            </div>

            {/* Cocina mejorada */}
            <div className="absolute right-40 bottom-8 w-36 h-32 border-2 border-orange-600 rounded-xl 
            flex flex-col items-center justify-center text-sm font-bold bg-linear-to-br from-orange-50 to-orange-100
             text-orange-700 shadow-lg">
              <svg className="w-12 h-12 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
              </svg>
              COCINA
            </div>

            {/* Bodega mejorada */}
            <div className="absolute right-8 bottom-8 w-28 h-32 border-2 border-gray-600 rounded-xl flex flex-col items-center
             justify-center text-xs font-bold bg-linear-to-br from-gray-100 to-gray-200 text-gray-700 shadow-lg">
              <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
              BODEGA
            </div>
          </div>

          {/* Panel lateral mejorado */}
          <div className="w-96 space-y-5">
            {/* Leyenda mejorada */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-6 border-2 border-gray-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-gray-200">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="font-bold text-gray-800 text-lg">Leyenda</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition">
                  <div className="w-8 h-8 bg-linear-to-br from-green-400 to-green-500 rounded-lg shadow-md"></div>
                  <span className="text-sm text-gray-800 font-semibold">En caja</span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition">
                  <div className="w-8 h-8 bg-linear-to-br from-blue-400 to-blue-500 rounded-lg shadow-md"></div>
                  <span className="text-sm text-gray-800 font-semibold">Reservada</span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition">
                  <div className="w-8 h-8 bg-linear-to-br from-red-400 to-red-500 rounded-lg shadow-md"></div>
                  <span className="text-sm text-gray-800 font-semibold">Ocupada</span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition">
                  <div className="w-8 h-8 bg-linear-to-br from-yellow-400 to-yellow-500 rounded-lg shadow-md"></div>
                  <span className="text-sm text-gray-800 font-semibold">Disponible</span>
                </div>
              </div>
            </div>

            {/* Información de mesa seleccionada */}
            {selectedMesa && (
              <div className="space-y-5">
                <div className="bg-linear-to-br from-white to-purple-50 rounded-2xl shadow-2xl p-6 border-2 border-purple-200">
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-purple-200">
                    <div className="bg-linear-to-br from-purple-500 to-purple-600 rounded-full p-2 shadow-lg">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg">
                      Mesa {selectedMesa.numero_mesa}
                    </h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-semibold">Capacidad:</span> {selectedMesa.capacidad} personas</p>
                    <p>
                      <span className="font-semibold">Estado Actual:</span>{' '}
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        getMesaStatus(selectedMesa._id) === 'disponible' ? 'bg-yellow-100 text-yellow-800' :
                        getMesaStatus(selectedMesa._id) === 'reservada' ? 'bg-blue-100 text-blue-800' :
                        getMesaStatus(selectedMesa._id) === 'ocupada' ? 'bg-red-100 text-red-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {getStatusText(getMesaStatus(selectedMesa._id))}
                      </span>
                    </p>
                    
                    {reservacionInfo ? (
                      <>
                        <hr className="my-2" />
                        <p className="font-semibold text-blue-800">Información de Reservación:</p>
                        <p><span className="font-semibold">Cliente:</span> {reservacionInfo.id_usuario?.nombre || 'N/A'}</p>
                        <p><span className="font-semibold">Teléfono:</span> {reservacionInfo.id_usuario?.telefono || 'N/A'}</p>
                        <p><span className="font-semibold">Email:</span> {reservacionInfo.id_usuario?.email || 'N/A'}</p>
                        <p><span className="font-semibold">Fecha:</span> {new Date(reservacionInfo.fecha).toLocaleDateString('es-ES')}</p>
                        <p><span className="font-semibold">Hora:</span> {reservacionInfo.hora}</p>
                        <p><span className="font-semibold">Comensales:</span> {reservacionInfo.comensales}</p>
                        {reservacionInfo.notas && (
                          <p><span className="font-semibold">Notas:</span> {reservacionInfo.notas}</p>
                        )}
                        <p>
                          <span className="font-semibold">Estado Reserva:</span>{' '}
                          <span className={`px-2 py-1 rounded text-xs ${
                            reservacionInfo.estado === 'confirmada' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {reservacionInfo.estado}
                          </span>
                        </p>
                      </>
                    ) : (
                      <>
                        <hr className="my-2" />
                        <p className="text-gray-500 italic">
                          {getMesaStatus(selectedMesa._id) === 'ocupada' 
                            ? 'Mesa ocupada sin reservación previa'
                            : getMesaStatus(selectedMesa._id) === 'en_caja' || getMesaStatus(selectedMesa._id) === 'en_espera'
                            ? 'Cliente en proceso de pago'
                            : 'No hay reservación activa'}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Botones de control de estado */}
                <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-6 border-2 border-gray-200">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-gray-200">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                    <h3 className="font-bold text-gray-800 text-lg">Cambiar Estado</h3>
                  </div>
                  <div className="space-y-3">
                    <button
                      onClick={() => handleCambiarEstado("ocupada")}
                      className="w-full bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Marcar como Ocupada
                    </button>
                    <button
                      onClick={() => handleCambiarEstado("en_caja")}
                      className="w-full bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Marcar En Caja
                    </button>
                    <button
                      onClick={handleLiberarMesa}
                      className="w-full bg-linear-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-800 font-bold py-4 px-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                      </svg>
                      Liberar Mesa
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!selectedMesa && (
              <div className="bg-linear-to-br from-white to-purple-50 rounded-2xl shadow-2xl p-8 border-2 border-purple-200">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                  <p className="text-gray-600 font-semibold">
                    Haz clic en una mesa
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    Selecciona una mesa para ver su información y cambiar su estado
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminTablesStatusPage;
