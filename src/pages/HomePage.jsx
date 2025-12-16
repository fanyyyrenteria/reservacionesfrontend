import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
    const { isAuthenticated, user } = useAuth();

    return (
        <div className="min-h-screen bg-linear-to-b from-blue-400 to-blue-300 flex items-center justify-center py-12">
            <div className="max-w-2xl w-full mx-auto">
        
                <div className="bg-blue-200 rounded-t-lg p-6 shadow-md">
                    <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
                        Restaurante &quot;El Titanic&quot;
                    </h1>
                    <div className="flex justify-end gap-4">
                        {!isAuthenticated ? (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-sm text-blue-800 hover:underline font-semibold"
                                >
                                    Iniciar sesión
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="text-sm text-blue-800 hover:underline font-semibold"
                                >
                                    Registrar
                                </Link>
                            </>
                        ) : (
                            <Link 
                                to={user?.rol === "admin" ? "/admin/panel" : "/user-main"} 
                                className="text-sm text-blue-800 hover:underline font-semibold"
                            >
                                Ir al panel
                            </Link>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-blue-300 p-12 rounded-b-lg shadow-xl">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl font-bold text-white mb-4 tracking-wide">
                            COMIDA PARA TODOS
                        </h2>
                        <p className="text-xl text-white mb-8">
                            ¡Reservar nunca fue tan exquisito!
                        </p>
                        
                        {isAuthenticated ? (
                            <Link 
                                to={user?.rol === "admin" ? "/admin/panel" : "/user-main"}
                                className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 px-12 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 inline-block text-lg"
                            >
                                Tu reserva perfecta a solo un clic
                            </Link>
                        ) : (
                            <Link 
                                to="/login"
                                className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 px-12 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 inline-block text-lg"
                            >
                                Tu reserva perfecta a solo un clic
                            </Link>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="mt-16 text-center">
                        <hr className="my-6 h-px border-t-0 bg-transparent bg-linear-to-r from-transparent via-white to-transparent opacity-50"/>
                        <p className="text-white text-sm">
                            Derechos Reservados &copy; 2025 Restaurante El Titanic
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;