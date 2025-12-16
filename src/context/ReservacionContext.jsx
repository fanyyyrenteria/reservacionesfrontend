import { createContext, useContext, useState, useEffect } from "react";
import { 
  getMesasRequest, 
  getReservacionesRequest,
  createReservacionRequest,
  confirmarReservacionRequest,
  cancelarReservacionRequest,
  actualizarEstadoMesaRequest,
  liberarMesaRequest
} from "../api/reservaciones";
import { toast } from "react-toastify";

const ReservacionContext = createContext();

export const useReservaciones = () => {
  const context = useContext(ReservacionContext);
  if (!context) {
    throw new Error("useReservaciones debe ser usado dentro de ReservacionProvider");
  }
  return context;
};

export function ReservacionProvider({ children }) {
  const [mesas, setMesas] = useState([]);
  const [reservaciones, setReservaciones] = useState([]);
  const [loading, setLoading] = useState(false);

  // Obtener todas las mesas
  const getMesas = async () => {
    try {
      setLoading(true);
      const res = await getMesasRequest();
      setMesas(res.data);
    } catch (error) {
      console.error(error);
      // Solo mostrar error si no es problema de autenticación
      if (error.response?.status !== 401 && error.response?.status !== 403) {
        toast.error("Error al cargar las mesas");
      }
    } finally {
      setLoading(false);
    }
  };

  // Obtener todas las reservaciones
  const getReservaciones = async () => {
    try {
      setLoading(true);
      const res = await getReservacionesRequest();
      setReservaciones(res.data);
    } catch (error) {
      console.error(error);
      // El error se maneja silenciosamente para evitar notificaciones molestas
    } finally {
      setLoading(false);
    }
  };

  // Crear nueva reservación
  const createReservacion = async (reservacion) => {
    try {
      await createReservacionRequest(reservacion);
      await getReservaciones(); // Recargar todas las reservaciones
      await getMesas(); // Recargar todas las mesas
      toast.success("Reservación creada exitosamente");
    } catch (error) {
      console.error(error);
      // El error se maneja en la página que llama esta función
      throw error;
    }
  };

  // Confirmar reservación
  const confirmarReservacion = async (id) => {
    try {
      const res = await confirmarReservacionRequest(id);
      await getReservaciones(); // Recargar todas las reservaciones
      await getMesas(); // Recargar todas las mesas
      toast.success("Reservación confirmada exitosamente");
      return res.data;
    } catch (error) {
      console.error(error);
      toast.error("Error al confirmar la reservación");
      throw error;
    }
  };

  // Cancelar reservación
  const cancelarReservacion = async (id) => {
    try {
      const res = await cancelarReservacionRequest(id);
      await getReservaciones(); // Recargar todas las reservaciones
      await getMesas(); // Recargar todas las mesas
      toast.success("Reservación cancelada exitosamente");
    } catch (error) {
      console.error(error);
      toast.error("Error al cancelar la reservación");
      throw error;
    }
  };

  // Obtener mesa por ID
  const getMesaById = (id) => {
    return mesas.find((mesa) => mesa._id === id);
  };

  // Obtener estado de mesa - ahora confía en el backend
  const getMesaStatus = (mesaId) => {
    // Primero buscar el estado directo de la mesa
    const mesa = mesas.find(m => m._id === mesaId);
    if (mesa && mesa.estado) {
      return mesa.estado;
    }
    
    // Si no hay estado en la mesa, asumir disponible
    return "disponible";
  };

  // Actualizar estado de mesa
  const actualizarEstadoMesa = async (mesaId, estado) => {
    try {
      await actualizarEstadoMesaRequest(mesaId, estado);
      await getMesas(); // Recargar todas las mesas
      toast.success("Estado de mesa actualizado");
    } catch (error) {
      //console.error(error);
      toast.error("Error al actualizar estado de mesa");
    }
  };

  // Liberar mesa
  const liberarMesa = async (mesaId) => {
    try {
      await liberarMesaRequest(mesaId);
      await getMesas(); // Recargar todas las mesas
      toast.success("Mesa liberada");
    } catch (error) {
      console.error(error);
      toast.error("Error al liberar mesa");
    }
  };

  return (
    <ReservacionContext.Provider
      value={{
        mesas,
        reservaciones,
        loading,
        getMesas,
        getReservaciones,
        createReservacion,
        confirmarReservacion,
        cancelarReservacion,
        getMesaById,
        getMesaStatus,
        actualizarEstadoMesa,
        liberarMesa,
      }}
    >
      {children}
    </ReservacionContext.Provider>
  );
}
