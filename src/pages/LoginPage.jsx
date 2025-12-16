import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/loginSchema";
import {
  IoEyeSharp,
  IoEyeOffSharp,
} from "react-icons/io5";
import ReCaptcha from "react-google-recaptcha";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const { signIn, isAuthenticated, errors: loginErrors, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [passwordShown, setPasswordShown] = useState(false);
  const [captchaValue, setCaptchaValue] = useState(null);

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    if (isAdmin) navigate("/admin/panel");
    else navigate("/user-main");
  }, [isAuthenticated, isAdmin]);

  const onSubmit = handleSubmit(async (values) => {
    signIn(values);
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-400 to-blue-300 flex items-center justify-center py-6 px-4 sm:py-12">
      <div className="max-w-md w-full mx-auto">
    
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Restaurante El Titanic</h1>
          <p className="text-sm sm:text-base text-blue-100">Reservaciones</p>
        </div>

        {/* Formulario de Login */}
        <div className="bg-blue-200 w-full p-6 sm:p-8 rounded-lg shadow-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 text-slate-900">
            Iniciar sesión
          </h2>

          {loginErrors.map((error, i) => (
            <div
              key={i}
              className="bg-red-600 p-2 my-2 text-white text-sm rounded"
            >
              {error}
            </div>
          ))}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-700">👤</span>
              <input
                type="email"
                placeholder="Correo electrónico"
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-300 placeholder-slate-500 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                {...register("email")}
              />
              {errors.email && (
                <span className="text-red-600 text-xs block mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-700">🔒</span>
              <input
                type={passwordShown ? "text" : "password"}
                placeholder="Contraseña"
                className="w-full pl-10 pr-10 py-2 rounded-full border border-slate-300 placeholder-slate-500 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                {...register("password")}
              />

              {passwordShown ? (
                <IoEyeSharp
                  size={20}
                  className="absolute right-3 top-3 cursor-pointer text-slate-700 hover:text-slate-900"
                  onClick={togglePasswordVisibility}
                />
              ) : (
                <IoEyeOffSharp
                  size={20}
                  className="absolute right-3 top-3 cursor-pointer text-slate-700 hover:text-slate-900"
                  onClick={togglePasswordVisibility}
                />
              )}

              {errors.password && (
                <span className="text-red-600 text-xs block mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className="flex justify-center mt-4">
              <ReCaptcha
                sitekey="6Lce_iwsAAAAAGBgSE4A3M7RleC58UelJGg-KStq"
                onChange={(value) => setCaptchaValue(value)}
              />
            </div>

            <button
              type="submit"
              disabled={!captchaValue}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-full transition disabled:bg-slate-400 disabled:cursor-not-allowed mt-6"
            >
              Entrar
            </button>

            <div className="text-center mt-6">
              <p className="text-sm text-slate-700">
                ¿No tienes cuenta?{' '}
                <Link
                  to="/register"
                  className="text-blue-800 font-semibold hover:underline"
                >
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
