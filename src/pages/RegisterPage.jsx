import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/registerSchema";
import {
  IoPersonAdd,
  IoLogIn,
  IoEyeSharp,
  IoEyeOffSharp,
} from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";

function RegisterPage() {
  const { signUp, isAuthenticated, errors: registerErrors } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });
  const navigate = useNavigate();
  const [passwordShown, setPasswordShown] = useState(false);
  const [passwordConfirmShown, setPasswordConfirmShown] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordShown(passwordShown ? false : true);
  };

  const togglePassworConfirmVisibility = () => {
    setPasswordConfirmShown(passwordConfirmShown ? false : true);
  };

  useEffect(() => {
    if (isAuthenticated) navigate("/user-main");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]); // Fin de useEffect

  const onSubmit = handleSubmit(async (values) => {
    console.log(values);
    signUp(values);
  }); // Fin de handleSubmit

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-b from-blue-400 to-blue-300 py-6 px-4">
      <div className="bg-blue-200 max-w-md w-full p-6 sm:p-10 rounded-lg shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5 text-gray-800 text-center">Registro</h1>
        {registerErrors.map((error, i) => (
          <div className="bg-red-500 p-2 my-2 text-white rounded" key={i}>
            {error}
          </div>
        ))}
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Nombre Completo</label>
            <input
              type="text"
              className="w-full bg-white text-gray-800
                   px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ border: errors.nombre ? "2px solid red" : "" }}
              placeholder="Tu nombre completo"
              {...register("nombre")}
            />
            {errors.nombre && (
              <span className="text-red-600 text-sm">{errors.nombre.message}</span>
            )}
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Teléfono</label>
            <input
              type="tel"
              className="w-full bg-white text-gray-800
                   px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ border: errors.telefono ? "2px solid red" : "" }}
              placeholder="10 dígitos"
              {...register("telefono")}
            />
            {errors.telefono && (
              <span className="text-red-600 text-sm">{errors.telefono.message}</span>
            )}
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              className="w-full bg-white text-gray-800
                   px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ border: errors.email ? "2px solid red" : "" }}
              placeholder="tu@email.com"
              {...register("email")}
            />
            {errors.email && (
              <span className="text-red-600 text-sm">{errors.email.message}</span>
            )}
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Contraseña</label>
            <div className="flex justify-end items-center relative">
              <input
                type={passwordShown ? "text" : "password"}
                className="w-full bg-white text-gray-800
                   px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ border: errors.password ? "2px solid red" : "" }}
                placeholder="Mínimo 6 caracteres"
                {...register("password")}
              />
              {passwordShown ? (
                <IoEyeSharp
                  size={25}
                  className="absolute mr-2 text-gray-600 cursor-pointer"
                  onClick={togglePasswordVisibility}
                />
              ) : (
                <IoEyeOffSharp
                  size={25}
                  className="absolute mr-2 text-gray-600 cursor-pointer"
                  onClick={togglePasswordVisibility}
                />
              )}
            </div>
            {errors.password && (
              <span className="text-red-600 text-sm">{errors.password.message}</span>
            )}
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Confirmar Contraseña</label>
            <div className="flex justify-end items-center relative">
              <input
                type={passwordConfirmShown ? "text" : "password"}
                className="w-full bg-white text-gray-800
                   px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ border: errors.confirm ? "2px solid red" : "" }}
                placeholder="Repite la contraseña"
                {...register("confirm")}
              />
              {passwordConfirmShown ? (
                <IoEyeSharp
                  size={25}
                  className="absolute mr-2 text-gray-600 cursor-pointer"
                  onClick={togglePassworConfirmVisibility}
                />
              ) : (
                <IoEyeOffSharp
                  size={25}
                  className="absolute mr-2 text-gray-600 cursor-pointer"
                  onClick={togglePassworConfirmVisibility}
                />
              )}
            </div>
            {errors.confirm && (
              <span className="text-red-600 text-sm">{errors.confirm.message}</span>
            )}
          </div>
          
          <button
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-full transition"
          >
            Registrar
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <Link to="/login" className="text-blue-800 hover:underline">
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
