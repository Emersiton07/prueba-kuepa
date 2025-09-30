import { app } from "@/atoms/kuepa"
import { useEffect, useState, FormEvent } from "react"
import { useTranslation } from "react-i18next"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import leadService from "@/services/leadService"
import programService from "@/services/programService"


export interface LeadsProps {
}

export default function Leads(props?: LeadsProps) {

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [mobilePhone, setMobilePhone] = useState("")
  const [programs, setPrograms] = useState<any[]>([])
  const [selectedProgram, setSelectedProgram] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    app.set({
      ...(app.get() || {}),
      app: 'kuepa',
      module: 'leads',
      window: 'crm',
      back: null,
      accent: 'purple',
      breadcrumb: [
        {
          title: 'Leads',
          url: '/leads'
        }
      ]
    })
  }, [])

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await programService.list()
        console.log(response.list)
        if (response?.list) {
          setPrograms(response.list)
        }
      } catch (err) {
        console.error("Error cargando programas", err)
      }
    }
    fetchPrograms()
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {

      if (!/\S+@\S+\.\S+/.test(email)) {
        setError("Correo inválido");
        setLoading(false);
        return
      }
      if (!/^\d{7,15}$/.test(mobilePhone)) {
        setError("Teléfono inválido");
        setLoading(false);
        return
      }


      const response = await leadService.upsert({
        first_name: firstName,
        last_name: lastName,
        email,
        mobile_phone: mobilePhone,
        interestProgram: selectedProgram,
      })

      if (response?.object?._id) {
        setSuccess(true)
      } else {
        setError("No se pudo crear el lead")
      }
    } catch (err: any) {
      setError("Error al crear el lead")
    }
    setLoading(false)
  }


  return (
  <div className="flex w-full h-[100vh] items-center justify-center bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 relative overflow-hidden">
    <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>

    <div className="relative bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-[430px] border border-transparent bg-clip-padding animate-fadeIn">
      
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600 drop-shadow-md">
          Crear nuevo Lead ✍️
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Completa los datos para registrar un contacto
        </p>
      </div>

      
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-4 bg-green-100 border-green-400">
          <AlertTitle className="text-green-700">Éxito ✅</AlertTitle>
          <AlertDescription>
            Lead creado correctamente
          </AlertDescription>
        </Alert>
      )}

      
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">👤</span>
          <input
            type="text"
            placeholder="Nombre"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="w-full border rounded-lg pl-10 pr-3 py-2 shadow-inner focus:ring-2 focus:ring-orange-400 outline-none transition"
          />
        </div>

        
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">👥</span>
          <input
            type="text"
            placeholder="Apellido"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            className="w-full border rounded-lg pl-10 pr-3 py-2 shadow-inner focus:ring-2 focus:ring-orange-400 outline-none transition"
          />
        </div>

       
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">📧</span>
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-lg pl-10 pr-3 py-2 shadow-inner focus:ring-2 focus:ring-orange-400 outline-none transition"
          />
        </div>

        
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">📱</span>
          <input
            type="text"
            placeholder="Teléfono"
            value={mobilePhone}
            onChange={(e) => setMobilePhone(e.target.value)}
            required
            className="w-full border rounded-lg pl-10 pr-3 py-2 shadow-inner focus:ring-2 focus:ring-orange-400 outline-none transition"
          />
        </div>

        
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400">🎓</span>
          <select
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
            required
            className="w-full border rounded-lg pl-10 pr-3 py-2 bg-white shadow-inner focus:ring-2 focus:ring-orange-400 outline-none transition"
          >
            <option value="">Seleccione un programa</option>
            {programs.map((program) => (
              <option key={program._id} value={program._id}>
                {program.name}
              </option>
            ))}
          </select>
        </div>

        
        <button
          type="submit"
          disabled={loading}
          className={`transition-all flex justify-center items-center gap-2 text-white font-semibold bg-gradient-to-r from-orange-500 to-purple-600 text-lg px-5 py-3 rounded-full shadow-md hover:shadow-xl active:scale-95 ${
            loading ? "animate-pulse" : ""
          }`}
        >
          {loading ? "Guardando..." : "Guardar Lead"}
        </button>
      </form>
    </div>
  </div>
)


}