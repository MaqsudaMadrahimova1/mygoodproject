import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { MapPin, CreditCard, Phone, User, ShoppingBag, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import api from '@/lib/api'
import toast from 'react-hot-toast'

const schema = z.object({
  fullName:  z.string().min(3, 'Ism kamida 3 ta belgi'),
  phone:     z.string().min(9, 'Telefon noto\'g\'ri'),
  city:      z.string().min(2, 'Shahar kiriting'),
  district:  z.string().min(2, 'Tuman kiriting'),
  street:    z.string().min(5, 'Ko\'cha va uy raqamini kiriting'),
  apartment: z.string().optional(),
  notes:     z.string().optional(),
  payment:   z.enum(['cash', 'click', 'payme']),
})
type FormData = z.infer<typeof schema>

const paymentMethods = [
  { value: 'cash',  label: 'Naqd pul', icon: '💵' },
  { value: 'click', label: 'Click',    icon: '📱' },
  { value: 'payme', label: 'Payme',    icon: '💳' },
]

export default function CheckoutPage() {
  const navigate   = useNavigate()
  const { items, total, clearCart } = useCartStore()
  const { user, isAuthenticated }   = useAuthStore()
  const [loading, setLoading]       = useState(false)
  const [done, setDone]             = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: user?.fullName || '',
      phone:    user?.phone || '',
      payment:  'cash',
    }
  })

  const totalPrice = total()
  const selectedPayment = watch('payment')

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sand-50">
        <div className="text-center card p-10 max-w-sm mx-4">
          <ShoppingBag size={48} className="text-sand-300 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-semibold text-sand-900 mb-2">Kirish talab etiladi</h2>
          <p className="text-sand-500 font-body mb-6">Buyurtma berish uchun hisobingizga kiring</p>
          <button onClick={() => navigate('/login')} className="btn-primary w-full">Kirish</button>
        </div>
      </div>
    )
  }

  if (items.length === 0 && !done) {
    navigate('/products')
    return null
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sand-50">
        <div className="text-center card p-12 max-w-md mx-4 animate-fade-up">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
          <h2 className="font-display text-3xl font-bold text-sand-900 mb-3">Buyurtma qabul qilindi!</h2>
          <p className="text-sand-500 font-body mb-2">Buyurtmangiz muvaffaqiyatli joylashtirildi.</p>
          <p className="text-sand-500 font-body mb-8">Tez orada aloqaga chiqamiz.</p>
          <div className="flex gap-3">
            <button onClick={() => navigate('/orders')} className="flex-1 btn-outline">
              Buyurtmalarim
            </button>
            <button onClick={() => navigate('/')} className="flex-1 btn-primary">
              Bosh sahifa
            </button>
          </div>
        </div>
      </div>
    )
  }

  const onSubmit = async (formData: FormData) => {
    setLoading(true)
    try {
      await api.post('/orders', {
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
        address: {
          fullName:  formData.fullName,
          phone:     formData.phone,
          city:      formData.city,
          district:  formData.district,
          street:    formData.street,
          apartment: formData.apartment,
        },
        paymentMethod: formData.payment,
        notes: formData.notes,
      })
      clearCart()
      setDone(true)
    } catch {
      toast.error('Buyurtma berishda xatolik')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-sand-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="section-title mb-8">Buyurtma berish</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Left — form */}
            <div className="lg:col-span-3 space-y-6">
              {/* Delivery info */}
              <div className="card p-6">
                <h2 className="font-display text-xl font-semibold text-sand-900 mb-5 flex items-center gap-2">
                  <User size={20} className="text-primary-600" /> Shaxsiy ma'lumotlar
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">To'liq ism</label>
                    <input {...register('fullName')} className="input-field" placeholder="Ism Familiya" />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-sand-700 mb-1.5 flex items-center gap-1">
                      <Phone size={14} /> Telefon
                    </label>
                    <input {...register('phone')} className="input-field" placeholder="+998 90 123 45 67" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="card p-6">
                <h2 className="font-display text-xl font-semibold text-sand-900 mb-5 flex items-center gap-2">
                  <MapPin size={20} className="text-primary-600" /> Yetkazib berish manzili
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">Shahar</label>
                    <input {...register('city')} className="input-field" placeholder="Toshkent" />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">Tuman</label>
                    <input {...register('district')} className="input-field" placeholder="Yunusobod" />
                    {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">Ko'cha va uy</label>
                    <input {...register('street')} className="input-field" placeholder="Ko'cha nomi, uy raqami" />
                    {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">
                      Xonadon (ixtiyoriy)
                    </label>
                    <input {...register('apartment')} className="input-field" placeholder="12B" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-sand-700 mb-1.5">
                      Izoh (ixtiyoriy)
                    </label>
                    <textarea {...register('notes')} rows={3}
                      className="input-field resize-none" placeholder="Qo'shimcha ma'lumot..." />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="card p-6">
                <h2 className="font-display text-xl font-semibold text-sand-900 mb-5 flex items-center gap-2">
                  <CreditCard size={20} className="text-primary-600" /> To'lov usuli
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {paymentMethods.map(m => (
                    <label key={m.value}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer
                                 transition-all duration-200 ${
                        selectedPayment === m.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-sand-200 hover:border-primary-200'
                      }`}>
                      <input {...register('payment')} type="radio" value={m.value} className="sr-only" />
                      <span className="text-2xl">{m.icon}</span>
                      <span className="text-sm font-body font-medium text-sand-700">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — order summary */}
            <div className="lg:col-span-2">
              <div className="card p-6 sticky top-24">
                <h2 className="font-display text-xl font-semibold text-sand-900 mb-5">Buyurtma tafsiloti</h2>
                <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.product.imageUrl} alt={item.product.name}
                        className="w-14 h-14 object-cover rounded-xl bg-sand-100 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-body font-semibold text-sand-900 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-sand-500">{item.quantity} ta</p>
                        <p className="text-sm font-body font-semibold text-primary-600">
                          {(item.product.price * item.quantity).toLocaleString()} so'm
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-sand-100 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-sand-600 font-body">
                    <span>Mahsulotlar:</span>
                    <span>{totalPrice.toLocaleString()} so'm</span>
                  </div>
                  <div className="flex justify-between text-sm text-sand-600 font-body">
                    <span>Yetkazib berish:</span>
                    <span className="text-green-600 font-medium">Bepul</span>
                  </div>
                  <div className="flex justify-between font-display text-xl font-semibold text-sand-900 pt-2 border-t border-sand-100">
                    <span>Jami:</span>
                    <span>{totalPrice.toLocaleString()} so'm</span>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full btn-primary py-4 text-base rounded-2xl mt-5
                             disabled:opacity-60 disabled:cursor-not-allowed
                             flex items-center justify-center gap-2">
                  {loading ? (
                    <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Joylashtirilmoqda...</>
                  ) : 'Buyurtma berish'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
