import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Swal from 'sweetalert2'; // Para que los mensajes se vean bien

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    // Usamos las credenciales que definiste
    if(email === "admin@sena.com" && password === "1234"){
      login()
      Swal.fire({
        icon: 'success',
        title: '¡Bienvenido!',
        text: 'Acceso concedido',
        timer: 1500,
        showConfirmButton: false
      });
      navigate("/")
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Credenciales incorrectas',
        confirmButtonColor: '#9333ea'
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md">
        {/* Logo / Icono */}
        <div className="flex justify-center mb-8">
          <div className="h-16 w-16 rounded-3xl bg-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-2xl shadow-purple-500/20">
            A
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/10">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Agenda ADSO</h1>
            <p className="text-slate-500 text-sm mt-2">Ingresa tus credenciales para continuar</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="ejemplo@sena.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/30 transform active:scale-[0.98] transition-all"
            >
              Iniciar sesión
            </button>
          </form>

          <footer className="mt-8 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              SENA CTMA - Proyecto ABP
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}