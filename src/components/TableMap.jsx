import { useState } from "react";
import { useReservaciones } from "../context/ReservacionContext";
import { useNavigate } from "react-router-dom";

function TableMap({ isAdmin = false }) {
  const { mesas, getMesaStatus, getMesas, getReservaciones } = useReservaciones();
  const [, setSelectedMesa] = useState(null);
  const navigate = useNavigate();

  const handleActualizarVista = async () => {
    try {
      await getMesas();
      await getReservaciones();
      alert('Vista actualizada exitosamente');
    } catch (error) {
      console.error(error);
      alert('Error al actualizar la vista');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "disponible":
        return "bg-gradient-to-br from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600";
      case "reservada":
        return "bg-gradient-to-br from-blue-400 to-blue-500";
      case "ocupada":
        return "bg-gradient-to-br from-red-400 to-red-500";
      case "en_caja":
        return "bg-gradient-to-br from-green-400 to-green-500";
      default:
        return "bg-gradient-to-br from-gray-400 to-gray-500";
    }
  };

  const handleMesaClick = (mesa) => {
    const status = getMesaStatus(mesa._id);
    if (status === "disponible") {
      setSelectedMesa(mesa);
      navigate(`/reservaciones/detalles/${mesa._id}`);
    }
  };

  // Crear representación visual del restaurante
  const renderMesas = () => {
    return mesas.map((mesa, _index) => {
      const status = getMesaStatus(mesa._id);
      const colorClass = getStatusColor(status);
      
      // Posiciones aproximadas basadas en el mockup
      let position = {};
      const num = mesa.numero_mesa;
      
      // Distribuir mesas en grid 4x5 con espacio para áreas especiales
      if (num <= 5) {
        // Fila 1 - parte superior
        position = {
          top: "12%",
          left: `${20 + (num - 1) * 14}%`
        };
      } else if (num <= 10) {
        // Fila 2
        position = {
          top: "30%",
          left: `${20 + (num - 6) * 14}%`
        };
      } else if (num <= 15) {
        // Fila 3
        position = {
          top: "48%",
          left: `${20 + (num - 11) * 14}%`
        };
      } else if (num <= 20) {
        // Fila 4 - parte inferior
        position = {
          top: "66%",
          left: `${20 + (num - 16) * 14}%`
        };
      }

      return (
        <div
          key={mesa._id}
          className={`absolute ${colorClass} rounded-2xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-white font-bold shadow-xl ${
            status === "disponible" ? "hover:scale-110 animate-pulse-slow" : "cursor-not-allowed opacity-90"
          }`}
          style={{
            ...position,
            width: "70px",
            height: "70px"
          }}
          onClick={() => handleMesaClick(mesa)}
          title={`Mesa ${mesa.numero_mesa} - ${status} (${mesa.capacidad} personas)`}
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
    <div className="bg-linear-to-b from-blue-400 to-blue-300 min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Mejorado */}
        <div className="bg-linear-to-r from-blue-100 to-blue-200 rounded-2xl p-6 shadow-2xl mb-6 flex items-center justify-between border-2 border-blue-300">
          <button
            onClick={() => navigate(isAdmin ? '/admin/panel' : '/user-main')}
            className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Estado de Mesas
            </h1>
            <p className="text-sm text-gray-600 mt-1">Selecciona una mesa disponible para reservar</p>
          </div>
          <div className="w-32"></div>
        </div>

        <div className="flex gap-6">
          {/* Mapa del restaurante Mejorado */}
          <div className="flex-1 bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl shadow-2xl p-8 relative border-2 border-gray-200" 
          style={{ minHeight: "700px" }}>
            {/* Título del mapa */}
            <div className="absolute top-6 left-8 z-10">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1
                   1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Plano del Local
              </h3>
            </div>

            {/* Terraza con mejor estilo */}
            <div className="absolute left-8 top-24 w-24 h-96 border-4 border-green-600 rounded-x
              l flex flex-col items-center justify-center 
            text-sm text-green-700 bg-linear-to-br from-green-50 to-green-100 font-bold shadow-lg">
              <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
              </svg>
              TERRAZA
            </div>

            {/* Área de mesas */}
            {renderMesas()}

            {/* WC Femenino Mejorado */}
            <div className="absolute right-8 top-24 w-28 h-36 border-4 border-pink-400 rounded-xl 
            flex flex-col items-center justify-center text-xs bg-linear-to-br from-pink-50 to-pink-100 font-bold text-pink-700 shadow-lg">
              <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
              </svg>
              WC<br/>DAMAS
            </div>

            {/* WC Masculino Mejorado */}
            <div className="absolute right-8 top-72 w-28 h-36 border-4 border-blue-400 rounded-xl flex flex-col items-center 
            justify-center text-xs bg-linear-to-br from-blue-50 to-blue-100 font-bold text-blue-700 shadow-lg">
              <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
              </svg>
              WC<br/>CABALLEROS
            </div>

            {/* Caja Mejorada */}
            <div className="absolute left-36 bottom-8 w-32 h-20 border-4 border-yellow-600 rounded-xl flex items-center 
            justify-center text-sm font-bold bg-linear-to-br from-yellow-50 to-yellow-100 text-yellow-800 shadow-lg">
              <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
              </svg>
              CAJA
            </div>

            {/* Cocina Mejorada */}
            <div className="absolute right-48 bottom-8 w-40 h-36 border-4 border-orange-600 rounded-xl flex flex-col items-center justify-center text-sm 
            font-bold bg-linear-to-br from-orange-50 to-orange-100 text-orange-700 shadow-lg">
              <svg className="w-14 h-14 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
              </svg>
              COCINA
            </div>

            {/* Bodega Mejorada */}
            <div className="absolute right-8 bottom-8 w-32 h-36 border-4 border-gray-600 rounded-xl flex flex-col items-center 
            justify-center text-xs font-bold bg-linear-to-br from-gray-100 to-gray-200 text-gray-700 shadow-lg">
              <svg className="w-12 h-12 mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
              BODEGA
            </div>
          </div>

          {/* Panel lateral mejorado */}
          <div className="w-80 space-y-5">
            {/* Leyenda Mejorada */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-6 border-2 border-gray-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-gray-200">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

            {/* Botones de acción mejorados */}
            {!isAdmin && (
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    const mesaDisponible = mesas.find(m => getMesaStatus(m._id) === 'disponible');
                    if (mesaDisponible) {
                      navigate(`/reservaciones/detalles/${mesaDisponible._id}`);
                    } else {
                      alert('No hay mesas disponibles en este momento');
                    }
                  }}
                  className="w-full bg-linear-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-800 font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Reservar
                </button>
                <button 
                  onClick={handleActualizarVista}
                  className="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Actualizar Vista
                </button>
                <button 
                  onClick={() => navigate('/reservaciones/estatus')}
                  className="w-full bg-linear-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  Ver Mis Reservas
                </button>
              </div>
            )}

            {/* Botón de mensajes/notificaciones mejorado */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-6 border-2 border-gray-200">
              <h3 className="text-center text-sm font-semibold text-gray-600 mb-3">¿Necesitas ayuda?</h3>
              <button 
                onClick={() => {
                  alert('Contacta al restaurante:\n📞 Teléfono: (123) 456-7890\n📧 Email: info@restaurante.com\n🕒 Horario: 10:00 AM - 10:00 PM');
                }}
                className="w-full bg-linear-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 p-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex flex-col items-center gap-2"
                title="Contactar al restaurante"
              >
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                </svg>
                <span className="text-white font-bold text-sm">Contactar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TableMap;
