import { app } from "@/atoms/kuepa"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom";

export interface HomeProps {
}

export default function Home (props?: HomeProps) {
  const location = useNavigate();

  useEffect(() => {
    app.set({
      ...(app.get() || {}),
      app: 'kuepa',
      module: 'home',
      window: 'crm',
      back: null,
      accent: 'slate',
      breadcrumb:[
        {
          title: 'Home',
          url: '/home'
        }
      ]
    })
  }, [])

  return (
    <div className="flex flex-col items-center justify-start min-h-[100vh] bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 p-8 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>

      {/* Banner principal */}
      <div className="relative w-full max-w-4xl bg-white/95 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-transparent bg-clip-padding animate-fadeIn mb-10">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600 drop-shadow-md mb-4">
          ¡Bienvenido a Kuepa CRM!
        </h1>
        <p className="text-gray-600 text-lg">
          Administra tus leads y programas de manera sencilla y rápida.
        </p>
      </div>

      {/* Sección de tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div
          className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-transparent transition transform hover:scale-105 hover:shadow-2xl cursor-pointer"
          onClick={() => location("/leads")}
        >
          <h2 className="text-2xl font-bold mb-2">Leads</h2>
          <p className="text-gray-500 mb-4">
            Contactos
          </p>
          <button className="px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-semibold hover:shadow-lg transition">
            Ir a Leads
          </button>
        </div>

        <div
          className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-transparent transition transform hover:scale-105 hover:shadow-2xl cursor-pointer"
          onClick={() => window.open("https://www.kuepa.com/", "_blank")}
        >
          <h2 className="text-2xl font-bold mb-2">Programas</h2>
          <p className="text-gray-500 mb-4">
            Gestiona tus programas educativos y asigna intereses a tus leads.
          </p>
          <button className="px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-semibold hover:shadow-lg transition">
            Ver Programas
          </button>
        </div>

      </div>
    </div>
  );
}