import axios from "./axiosinstance";

// API para mesas
export const getMesasRequest = () => axios.get("/mesas");
export const getMesaRequest = (id) => axios.get(`/mesas/${id}`);
export const createMesaRequest = (mesa) => axios.post("/mesas", mesa);
export const updateMesaRequest = (id, mesa) => axios.put(`/mesas/${id}`, mesa);
export const deleteMesaRequest = (id) => axios.delete(`/mesas/${id}`);
export const actualizarEstadoMesaRequest = (id, estado) => axios.put(`/mesas/${id}/estado`, { estado });
export const liberarMesaRequest = (id) => axios.put(`/mesas/${id}/liberar`);

// API para reservaciones
export const getReservacionesRequest = () => axios.get("/reservaciones");
export const getReservacionesPendientesRequest = () => axios.get("/reservaciones/pendientes");
export const getReservacionesByUserRequest = (userId) => axios.get(`/reservaciones/usuario/${userId}`);
export const getReservacionRequest = (id) => axios.get(`/reservaciones/${id}`);
export const createReservacionRequest = (reservacion) => axios.post("/reservaciones", reservacion);
export const confirmarReservacionRequest = (id) => axios.put(`/reservaciones/${id}/confirmar`);
export const rechazarReservacionRequest = (id) => axios.put(`/reservaciones/${id}/rechazar`);
export const cancelarReservacionRequest = (id) => axios.put(`/reservaciones/${id}/cancelar`);
export const getNotificacionesByUserRequest = (userId) => axios.get(`/reservaciones/notificaciones/${userId}`);

// API para clientes (usuarios)
export const getClientesRequest = () => axios.get("/clientes");
export const searchClienteRequest = (query) => axios.get(`/clientes/search?q=${query}`);
