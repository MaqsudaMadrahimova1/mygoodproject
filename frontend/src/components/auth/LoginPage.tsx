import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Home } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'

const schema = z.object({
  email:    z.string().email('Email noto\'g\'ri'),
  password: z.string().min(6, 'Parol kamida 6 ta belgi'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoading } = useAuthStore()
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: FormData) => {
    const ok = await login(data)
    if (ok) navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sand-50 to-primary-50/30 flex">
      {/* Left panel - image */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80"
          alt="Chiroyli uy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/40" />
        <div className="absolute bottom-12 left-12 text-white">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Home size={20} className="text-white" />
            </div>
            <span className="font-display text-2xl font-semibold">Hobi.uz</span>
          </Link>
          <h2 className="font-display text-4xl font-bold mb-3">Xush kelibsiz!</h2>
          <p className="text-white/80 font-body text-lg max-w-sm">
            Orzuingizdagi uyni yaratishni davom ettiring
          </p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Home size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-semibold text-sand-900">Hobi.uz</span>
            </Link>
          </div>

          <h1 className="font-display text-3xl font-bold text-sand-900 mb-2">Kirish</h1>
          <p className="text-sand-500 font-body mb-8">
            Hisobingiz yo'qmi?{' '}
            <Link to="/register" className="text-primary-600 hover:underline font-medium">
              Ro'yxatdan o'ting
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="siz@email.com"
                className="input-field"
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">
                Parol
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="input-field pr-11"
                  autoComplete="current-password"
                />
                <button type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400
                             hover:text-sand-600 transition-colors">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full btn-primary py-4 text-base rounded-2xl disabled:opacity-60
                         disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {isLoading ? (
                <><span className="w-5 h-5 border-2 border-white/30 border-t-white
                                   rounded-full animate-spin" /> Kirish...</>
              ) : 'Kirish'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
