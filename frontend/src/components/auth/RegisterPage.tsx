import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Home } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import axios from 'axios'

const schema = z.object({
  fullName: z.string().min(2, 'Ism kamida 2 ta belgi'),
  email:    z.string().email('Email noto\'g\'ri'),
  phone:    z.string().optional(),
  password: z.string().min(6, 'Parol kamida 6 ta belgi'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Parollar mos emas',
  path: ['confirmPassword'],
})
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register: registerUser, isLoading } = useAuthStore()
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: any) => {
    // 1. confirmPassword ni backendga yubormaymiz
    const { confirmPassword, ...registerData } = data;
  
    try {
      // 2. MANZIL: Ro'yxatdan o'tish uchun /auth/register bo'lishi shart!
      const res = await axios.post('http://localhost:4000/api/auth/register', registerData);
      
      // 3. O'ZGARUVCHI: 'res' (yuqorida e'lon qilingan nomi bilan bir xil bo'lishi kerak)
      if (res.data) {
        localStorage.setItem('pending_email', data.email);
        navigate('/verify-email');
        toast.success("Kod emailingizga yuborildi!");
      }
    } catch (error: any) {
      // Backenddan kelgan aniq xatoni ko'rsatish
      toast.error(error.response?.data?.message || "Xatolik yuz berdi");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sand-50 to-primary-50/30 flex">
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
          alt="Uy interer"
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
          <h2 className="font-display text-4xl font-bold mb-3">Qo'shiling!</h2>
          <p className="text-white/80 font-body text-lg max-w-sm">
            Minglab mahsulotlar va interer stillariga kirish imkoniga ega bo'ling
          </p>
        </div>
      </div>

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

          <h1 className="font-display text-3xl font-bold text-sand-900 mb-2">Ro'yxatdan o'tish</h1>
          <p className="text-sand-500 font-body mb-8">
            Hisobingiz bormi?{' '}
            <Link to="/login" className="text-primary-600 hover:underline font-medium">Kiring</Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">
                To'liq ism
              </label>
              <input {...register('fullName')} placeholder="Ism Familiya"
                className="input-field" />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">Email</label>
              <input {...register('email')} type="email" placeholder="siz@email.com"
                className="input-field" />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">
                Telefon (ixtiyoriy)
              </label>
              <input {...register('phone')} placeholder="+998 90 123 45 67"
                className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">Parol</label>
              <div className="relative">
                <input {...register('password')} type={showPass ? 'text' : 'password'}
                  placeholder="••••••••" className="input-field pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400 hover:text-sand-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-sand-700 mb-1.5">
                Parolni tasdiqlang
              </label>
              <input {...register('confirmPassword')} type={showPass ? 'text' : 'password'}
                placeholder="••••••••" className="input-field" />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full btn-primary py-4 text-base rounded-2xl disabled:opacity-60
                         disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2">
              {isLoading ? (
                <><span className="w-5 h-5 border-2 border-white/30 border-t-white
                                   rounded-full animate-spin" /> Yuklanmoqda...</>
              ) : 'Ro\'yxatdan o\'tish'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
