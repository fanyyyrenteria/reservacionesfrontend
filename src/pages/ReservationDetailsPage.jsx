import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useReservaciones } from "../context/ReservacionContext";
import { useAuth } from "../context/AuthContext";
import { createReservacionRequest } from "../api/reservaciones";
import { toast } from "react-toastify";

function ReservationDetailsPage() {
  const { mesaId } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { getMesaById, mesas, getMesaStatus, getMesas, getReservaciones } = useReservaciones();
  
  const [formData, setFormData] = useState({
    fecha: "",
    hora: "",
    comensales: 1,
    notas: "",
  });

  const mesa = getMesaById(mesaId);
  const mesaStatus = getMesaStatus(mesaId);

  useEffect(() => {
    if (!mesa) {
      toast.error("Mesa no encontrada");
      navigate(isAdmin ? "/admin/mesas" : "/reservaciones/mapa");
      return;
    }
    
    if (mesaStatus !== "disponible") {
      toast.error("Esta mesa no está disponible");
      navigate(isAdmin ? "/admin/mesas" : "/reservaciones/mapa");
    }
  }, [mesa, mesaStatus, navigate, isAdmin]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fecha || !formData.hora) {
      toast.error("Por favor complete todos los campos requeridos");
      return;
    }

    // Validar que la fecha no sea en el pasado
    const fechaReserva = new Date(`${formData.fecha}T${formData.hora}`);
    const ahora = new Date();
    if (fechaReserva < ahora) {
      toast.error("La fecha de reserva debe ser futura");
      return;
    }

    try {
      await createReservacionRequest({
        id_mesa: mesaId,
        id_usuario: user.id,
        fecha: formData.fecha,
        hora: formData.hora,
        comensales: parseInt(formData.comensales),
        notas: formData.notas,
        estado: isAdmin ? "confirmada" : "pendiente"
      });

      // Recargar mesas y reservaciones
      await getMesas();
      await getReservaciones();

      if (isAdmin) {
        toast.success("Reservación creada y confirmada");
        navigate("/admin/mesas");
      } else {
        toast.success("Reservación enviada. Espera confirmación del restaurante");
        navigate("/reservaciones/estatus");
      }
    } catch (error) {
      console.error(error);
      // El error ya se maneja y se muestra apropiadamente
    }
  };

  const handleCancel = () => {
    navigate(isAdmin ? "/admin/mesas" : "/reservaciones/mapa");
  };

  if (!mesa) return null;

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-400 to-blue-300 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-blue-200 rounded-t-lg p-4 shadow-md mb-4 flex items-center justify-between">
          <button
            onClick={handleCancel}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow transition flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver
          </button>
          <h1 className="text-2xl font-bold text-gray-800 flex-1 text-center">
            Detalles de Reserva
          </h1>
          <div className="w-24"></div>
        </div>

        <div className="flex gap-6">
          {/* Mapa del restaurante - Vista mejorada */}
          <div className="flex-1 bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl shadow-2xl p-8 relative border-2 border-gray-200" style={{ minHeight: "600px" }}>
            {/* Título del mapa */}
            <div className="absolute top-4 left-8 z-10">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Plano del Restaurante
              </h3>
            </div>

            {/* Leyenda */}
            <div className="absolute top-4 right-8 bg-white p-3 rounded-lg shadow-lg border border-gray-200 z-10">
              <div className="text-xs font-semibold text-gray-600 mb-2">Estado:</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-400 rounded border-2 border-yellow-600"></div>
                  <span className="text-xs text-gray-700">Seleccionada</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-xs text-gray-700">Disponible</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-xs text-gray-700">Reservada</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-xs text-gray-700">Ocupada</span>
                </div>
              </div>
            </div>

            {/* Contenedor del mapa */}
            <div className="absolute inset-0 p-8 pt-20">
              {/* Área de entrada */}
              <div className="absolute left-8 top-24 right-8 h-12 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-sm font-semibold text-gray-600 bg-gray-50">
                🚪 ENTRADA PRINCIPAL
              </div>

              {/* Terraza izquierda */}
              <div className="absolute left-8 top-44 w-24 h-72 border-2 border-green-600 rounded-xl 
              
              flex flex-col items-center justify-center text-xs font-bold text-green-700 bg-linear-to-br from-green-50 to-green-100 shadow-lg">
                <svg className="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
                TERRAZA
              </div>

              {/* Mesas en distribución mejorada */}
              <div className="absolute left-36 top-44 right-36 bottom-32">
                {/* Fila 1 - 5 mesas */}
                {mesas.slice(0, 5).map((m, index) => {
                  const isSelected = m._id === mesaId;
                  const status = getMesaStatus(m._id);
                  
                  let colorClass = "bg-gray-400";
                  let ringClass = "";
                  let shadowClass = "shadow-lg";
                  
                  if (isSelected) {
                    colorClass = "bg-gradient-to-br from-yellow-400 to-yellow-500";
                    ringClass = "ring-4 ring-yellow-600 ring-offset-2";
                    shadowClass = "shadow-2xl";
                  } else if (status === "disponible") {
                    colorClass = "bg-gradient-to-br from-green-400 to-green-500";
                  } else if (status === "reservada") {
                    colorClass = "bg-gradient-to-br from-blue-400 to-blue-500";
                  } else if (status === "ocupada") {
                    colorClass = "bg-gradient-to-br from-red-400 to-red-500";
                  }

                  return (
                    <div
                      key={m._id}
                      className={`absolute ${colorClass} ${ringClass} ${shadowClass} rounded-2xl flex flex-col items-center justify-center text-white hover:scale-110 transition-transform duration-200`}
                      style={{
                        width: "70px",
                        height: "70px",
                        top: "5%",
                        left: `${index * 18}%`
                      }}
                    >
                      <div className="text-2xl font-bold">{m.numero_mesa}</div>
                      <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-0.5 rounded-full">
                        {m.capacidad}p
                      </div>
                    </div>
                  );
                })}

                {/* Fila 2 - 5 mesas */}
                {mesas.slice(5, 10).map((m, index) => {
                  const isSelected = m._id === mesaId;
                  const status = getMesaStatus(m._id);
                  
                  let colorClass = "bg-gray-400";
                  let ringClass = "";
                  let shadowClass = "shadow-lg";
                  
                  if (isSelected) {
                    colorClass = "bg-gradient-to-br from-yellow-400 to-yellow-500";
                    ringClass = "ring-4 ring-yellow-600 ring-offset-2";
                    shadowClass = "shadow-2xl";
                  } else if (status === "disponible") {
                    colorClass = "bg-gradient-to-br from-green-400 to-green-500";
                  } else if (status === "reservada") {
                    colorClass = "bg-gradient-to-br from-blue-400 to-blue-500";
                  } else if (status === "ocupada") {
                    colorClass = "bg-gradient-to-br from-red-400 to-red-500";
                  }

                  return (
                    <div
                      key={m._id}
                      className={`absolute ${colorClass} ${ringClass} ${shadowClass} rounded-2xl flex flex-col items-center justify-center text-white hover:scale-110 transition-transform duration-200`}
                      style={{
                        width: "70px",
                        height: "70px",
                        top: "35%",
                        left: `${index * 18}%`
                      }}
                    >
                      <div className="text-2xl font-bold">{m.numero_mesa}</div>
                      <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-0.5 rounded-full">
                        {m.capacidad}p
                      </div>
                    </div>
                  );
                })}

                {/* Fila 3 - 5 mesas */}
                {mesas.slice(10, 15).map((m, index) => {
                  const isSelected = m._id === mesaId;
                  const status = getMesaStatus(m._id);
                  
                  let colorClass = "bg-gray-400";
                  let ringClass = "";
                  let shadowClass = "shadow-lg";
                  
                  if (isSelected) {
                    colorClass = "bg-gradient-to-br from-yellow-400 to-yellow-500";
                    ringClass = "ring-4 ring-yellow-600 ring-offset-2";
                    shadowClass = "shadow-2xl";
                  } else if (status === "disponible") {
                    colorClass = "bg-gradient-to-br from-green-400 to-green-500";
                  } else if (status === "reservada") {
                    colorClass = "bg-gradient-to-br from-blue-400 to-blue-500";
                  } else if (status === "ocupada") {
                    colorClass = "bg-gradient-to-br from-red-400 to-red-500";
                  }

                  return (
                    <div
                      key={m._id}
                      className={`absolute ${colorClass} ${ringClass} ${shadowClass} rounded-2xl flex flex-col items-center justify-center text-white hover:scale-110 transition-transform duration-200`}
                      style={{
                        width: "70px",
                        height: "70px",
                        top: "55%",
                        left: `${index * 18}%`
                      }}
                    >
                      <div className="text-2xl font-bold">{m.numero_mesa}</div>
                      <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-0.5 rounded-full">
                        {m.capacidad}p
                      </div>
                    </div>
                  );
                })}

                {/* Mesas restantes - distribuidas */}
                {mesas.slice(15, 20).map((m, index) => {
                  const isSelected = m._id === mesaId;
                  const status = getMesaStatus(m._id);
                  
                  let colorClass = "bg-gray-400";
                  let ringClass = "";
                  let shadowClass = "shadow-lg";
                  
                  if (isSelected) {
                    colorClass = "bg-gradient-to-br from-yellow-400 to-yellow-500";
                    ringClass = "ring-4 ring-yellow-600 ring-offset-2";
                    shadowClass = "shadow-2xl";
                  } else if (status === "disponible") {
                    colorClass = "bg-gradient-to-br from-green-400 to-green-500";
                  } else if (status === "reservada") {
                    colorClass = "bg-gradient-to-br from-blue-400 to-blue-500";
                  } else if (status === "ocupada") {
                    colorClass = "bg-gradient-to-br from-red-400 to-red-500";
                  }

                  return (
                    <div
                      key={m._id}
                      className={`absolute ${colorClass} ${ringClass} ${shadowClass} rounded-2xl flex flex-col items-center justify-center text-white hover:scale-110 transition-transform duration-200`}
                      style={{
                        width: "70px",
                        height: "70px",
                        top: "78%",
                        left: `${index * 18}%`
                      }}
                    >
                      <div className="text-2xl font-bold">{m.numero_mesa}</div>
                      <div className="text-xs mt-1 bg-black bg-opacity-30 px-2 py-0.5 rounded-full">
                        {m.capacidad}p
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Barra / Bar */}
              <div className="absolute left-36 bottom-24 w-64 h-16 border-2 border-amber-600 rounded-lg 
              flex items-center justify-center text-sm font-bold text-amber-700 bg-linear-to-r from-amber-100 to-amber-200 shadow-lg">
                🍺 BARRA
              </div>

              {/* WCs */}
              <div className="absolute right-8 top-44 w-24 h-28 border-2 border-pink-400 rounded-xl flex
               flex-col items-center justify-center text-xs font-bold text-pink-700 bg-linear-to-br from-pink-50 to-pink-100 shadow-lg">
                <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                </svg>
                WC DAMAS
              </div>
              <div className="absolute right-8 top-80 w-24 h-28 border-2 border-blue-400 rounded-xl flex 
              flex-col items-center justify-center text-xs font-bold text-blue-700 bg-linear-to-br from-blue-50 to-blue-100 shadow-lg">
                <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                </svg>
                WC CABALLEROS
              </div>

              {/* Cocina */}
              <div className="absolute right-8 bottom-24 w-32 h-32 border-2 border-orange-600 rounded-xl 
              flex flex-col items-center justify-center text-sm font-bold text-orange-700 bg-linear-to-br from-orange-50 to-orange-100 shadow-lg">
                <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
                </svg>
                COCINA
              </div>

              {/* Caja */}
              <div className="absolute left-36 bottom-8 w-28 h-12 border-2 border-gray-700 rounded-lg flex items-center 
              justify-center text-sm font-bold text-gray-700 bg-linear-to-br from-gray-200 to-gray-300 shadow-lg">
                💰 CAJA
              </div>
            </div>
          </div>

          {/* Panel de detalles de reserva */}
          <div className="w-96 bg-linear-to-br from-blue-50 via-white to-blue-50 rounded-2xl shadow-2xl p-8 border border-blue-200">
            {/* Header elegante */}
            <div className="text-center mb-6 pb-4 border-b-2 border-blue-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-full mb-3 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Detalles de Reserva</h2>
              <p className="text-sm text-gray-600 mt-1">Complete la información de su reserva</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Mesa */}
              <div className="bg-linear-to-r from-yellow-50 to-yellow-100 p-4 rounded-xl border border-yellow-300 shadow-sm">
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <svg className="w-5 h-5 mr-2 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                  Mesa Seleccionada
                </label>
                <div className="flex items-center justify-between bg-white p-3 rounded-lg">
                  <span className="text-2xl font-bold text-yellow-600">#{mesa.numero_mesa}</span>
                  <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    Hasta {mesa.capacidad} personas
                  </span>
                </div>
              </div>

              {/* Cliente */}
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 shadow-sm">
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                  </svg>
                  Cliente
                </label>
                <div className="bg-white p-3 rounded-lg text-gray-700 font-medium">
                  {user?.nombre || user?.email || "Usuario"}
                </div>
              </div>

              {/* Fecha y Hora en grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Fecha */}
                <div>
                  <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                    <svg className="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Fecha *
                  </label>
                  <input
                    type="date"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm text-gray-900"
                    required
                  />
                </div>

                {/* Hora */}
                <div>
                  <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                    <svg className="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Hora *
                  </label>
                  <input
                    type="time"
                    name="hora"
                    value={formData.hora}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm text-gray-900"
                    required
                  />
                </div>
              </div>

              {/* Comensales */}
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                  </svg>
                  Número de Comensales *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="comensales"
                    value={formData.comensales}
                    onChange={handleChange}
                    min="1"
                    max={mesa.capacidad}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm text-gray-900"
                    required
                  />
                  <span className="absolute right-4 top-3 text-sm text-gray-500">
                    / {mesa.capacidad}
                  </span>
                </div>
              </div>

              {/* Notas */}
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  Notas especiales
                </label>
                <textarea
                  name="notas"
                  value={formData.notas}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Ocasión especial, alergias alimentarias, preferencias..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition shadow-sm text-gray-900"
                />
              </div>

              {/* Botones */}
              <div className="space-y-3 pt-4">
                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {isAdmin ? "Confirmar Reserva" : "Solicitar Reserva"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full bg-gray-500 hover:bg-gray-600 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservationDetailsPage;
