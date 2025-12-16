function AboutPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0a1f33] via-[#0e2b4a] to-[#102f4f] p-6 flex items-center justify-center">
      <div className="max-w-6xl w-full">

        {/* Header */}
        <div className="bg-linear-to-r from-[#c9a24d] to-[#f5e6b8] rounded-t-2xl p-6 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#0a1f33] text-center tracking-wide">
            Restaurante “El Titanic”
          </h1>
          <p className="text-center text-sm uppercase tracking-widest text-[#0a1f33] mt-2">
            Primera Clase · Cocina Mexicana
          </p>
        </div>

        {/* Content */}
        <div className="bg-[#fdfcf8] rounded-b-2xl shadow-2xl p-10 space-y-14">

          {/* Sobre Nosotros */}
          <section>
            <h2 className="text-3xl font-serif font-semibold text-[#0a1f33] mb-6 text-center">
              Sobre Nosotros
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-gray-700 text-lg leading-relaxed">
                En <strong>Restaurante El Titanic</strong> rendimos homenaje a la elegancia,
                el romance y la grandeza del legendario trasatlántico, fusionándolo con
                lo mejor de la <strong>cocina mexicana</strong>.
                <br /><br />
                Cada platillo es preparado con ingredientes frescos y presentado
                con el cuidado y distinción de la primera clase.
              </p>

              <img
                src="https://media.istockphoto.com/id/1329476371/es/vector/rms-titanic-transatl%C3%A1ntico-hundi%C3%A9ndose-en-el-oc%C3%A9ano-por-la-noche-gran-crucero-transatl%C3%A1ntico.jpg?s=612x612&w=0&k=20&c=a95ybjJNw3TB4dZFkEQYSLLAqaEDKap-7hQJAtC5oAI="
                alt="Restaurante elegante"
                className="rounded-xl shadow-lg object-cover w-full h-72"
              />
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center justify-center">
            <div className="h-px w-32 bg-[#c9a24d]" />
            <span className="mx-4 text-[#c9a24d] text-xl">⚓</span>
            <div className="h-px w-32 bg-[#c9a24d]" />
          </div>

          {/* Menú */}
          <section>
            <h2 className="text-3xl font-serif font-semibold text-[#0a1f33] mb-8 text-center">
              Menú Destacado
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Platillo 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSskCR0-vqiWM4TZgN8VmYkvGoFRGXXGeFp5A&s"
                  alt="Tacos"
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-serif text-xl font-semibold text-[#0a1f33]">
                    Tacos de Rib Eye
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Carne premium, tortillas artesanales y salsa de la casa.
                  </p>
                </div>
              </div>

              {/* Platillo 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7wez3XD-GrmRFiGHlvjTNvu7TQIULLSovEQ&s"
                  alt="Mole mexicano"
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-serif text-xl font-semibold text-[#0a1f33]">
                    Mole Tradicional
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Receta clásica con pollo jugoso y ajonjolí tostado.
                  </p>
                </div>
              </div>

              {/* Platillo 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <img
                  src="https://www.aceitesdeolivadeespana.com/wp-content/uploads/2019/05/receta_de_chiles_en_nogada.jpeg"
                  alt="Chiles en nogada"
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-serif text-xl font-semibold text-[#0a1f33]">
                    Chiles en Nogada
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Platillo emblemático con nogada artesanal.
                  </p>
                </div>
              </div>

            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mt-12">
  
            {/* Horarios */}
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-md">
                          <h3 className="text-2xl font-serif font-semibold text-slate-900 mb-4 flex items-center gap-2">
                            🕒 Horarios
                          </h3>

                          <ul className="space-y-3 text-slate-700">
                            <li className="flex justify-between border-b border-slate-200 pb-2">
                              <span className="font-medium">Lunes a Viernes</span>
                              <span>12:00 PM – 11:00 PM</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-200 pb-2">
                              <span className="font-medium">Sábados</span>
                              <span>11:00 AM – 12:00 AM</span>
                            </li>
                            <li className="flex justify-between">
                              <span className="font-medium">Domingos</span>
                              <span>11:00 AM – 10:00 PM</span>
                            </li>
                          </ul>
                        </div>

                        {/* Contacto */}
                        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-md">
                          <h3 className="text-2xl font-serif font-semibold text-slate-900 mb-4 flex items-center gap-2">
                            📍 Contacto
                          </h3>

                          <div className="space-y-3 text-slate-700">
                            <p className="flex items-center gap-3">
                              <span className="text-slate-900">📞</span>
                              <span>(123) 456-7890</span>
                            </p>

                            <p className="flex items-center gap-3">
                              <span className="text-slate-900">✉️</span>
                              <span>info@eltitanic.com</span>
                            </p>

                            <p className="flex items-start gap-3">
                              <span className="text-slate-900">📍</span>
                              <span>
                                Calle Principal #123,<br />
                                Centro Histórico
                              </span>
                            </p>
                          </div>
                        </div>

                      </section>


          {/* Footer */}
          <div className="text-center border-t pt-6 text-sm text-gray-500">
            © 2025 Restaurante El Titanic · Todos los derechos reservados
          </div>

        </div>
      </div>
    </div>
  );
}

export default AboutPage;
