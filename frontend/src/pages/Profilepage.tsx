import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Phone, Mail, Lock, ShoppingBag, Camera, Check, X, Eye, EyeOff, ChevronRight } from 'lucide-react'
import api from '@/lib/api'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

type Tab = 'profile' | 'password' | 'orders'

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending:    { label: 'Kutilmoqda',    color: 'bg-yellow-100 text-yellow-700' },
  confirmed:  { label: 'Tasdiqlandi',   color: 'bg-blue-100 text-blue-700' },
  processing: { label: 'Jarayonda',     color: 'bg-purple-100 text-purple-700' },
  shipped:    { label: 'Yetkazilmoqda', color: 'bg-indigo-100 text-indigo-700' },
  delivered:  { label: 'Yetkazildi',    color: 'bg-green-100 text-green-700' },
  cancelled:  { label: 'Bekor',         color: 'bg-red-100 text-red-700' },
}

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, setUser, logout, isAuthenticated } = useAuthStore()
  const [tab, setTab] = useState<Tab>('profile')
  const [loading, setLoading] = useState(false)
  const [orders, setOrders] = useState<any[]>([])

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    avatar: user?.avatar || '',
  })

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showPasswords, setShowPasswords] = useState({
    current: false, new: false, confirm: false
  })

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return }
    loadProfile()
  }, [])

  useEffect(() => {
    if (tab === 'orders') loadOrders()
  }, [tab])

  const loadProfile = async () => {
    try {
      const { data } = await api.get('/users/profile')
      setProfileForm({
        fullName: data.fullName || '',
        email: data.email || '',
        phone: data.phone || '',
        avatar: data.avatar || '',
      })
    } catch {}
  }

  const loadOrders = async () => {
    try {
      const { data } = await api.get('/users/my-orders')
      setOrders(data)
    } catch {}
  }

  const saveProfile = async () => {
    setLoading(true)
    try {
      const { data } = await api.put('/users/profile', profileForm)
      if (setUser) setUser(data)
      toast.success('Profil yangilandi!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Xatolik yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  const savePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Yangi parollar mos kelmaydi')
      return
    }
    setLoading(true)
    try {
      await api.put('/users/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      toast.success('Parol o\'zgartirildi!')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Xatolik yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  const navTabs = [
    { id: 'profile',  label: 'Shaxsiy ma\'lumotlar', icon: User },
    { id: 'password', label: 'Parol o\'zgartirish',   icon: Lock },
    { id: 'orders',   label: 'Buyurtmalarim',         icon: ShoppingBag },
  ]

  return (
    <div className="min-h-screen bg-[#fdfaf7] py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex items-center gap-5 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-[#bc8e5c] flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
              {profileForm.avatar
                ? <img src={profileForm.avatar} alt="avatar" className="w-full h-full object-cover" />
                : user?.fullName?.[0]?.toUpperCase()
              }
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border-2 border-[#e8ddd4] rounded-full flex items-center justify-center shadow-sm hover:bg-[#f8f5f0] transition-colors">
              <Camera size={13} className="text-[#bc8e5c]" />
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2c1a0e]">{user?.fullName}</h1>
            <p className="text-sm text-[#9c7d6a]">{user?.email}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block
              ${user?.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-[#f5ede3] text-[#bc8e5c]'}`}>
              {user?.role === 'admin' ? '👑 Admin' : 'Foydalanuvchi'}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-2 shadow-sm">
              {navTabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id as Tab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${tab === t.id
                      ? 'bg-[#bc8e5c] text-white'
                      : 'text-[#9c7d6a] hover:bg-[#f8f5f0] hover:text-[#2c1a0e]'}`}>
                  <t.icon size={16} />
                  {t.label}
                </button>
              ))}
              <div className="border-t border-[#f0e8df] mt-2 pt-2">
                <button onClick={() => { logout(); navigate('/') }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 transition-all">
                  <X size={16} /> Chiqish
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">

            {/* PROFIL */}
            {tab === 'profile' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#2c1a0e] text-lg mb-6">Shaxsiy ma'lumotlar</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#9c7d6a] mb-1.5 flex items-center gap-1">
                      <User size={13} /> To'liq ism
                    </label>
                    <input value={profileForm.fullName}
                      onChange={e => setProfileForm(p => ({ ...p, fullName: e.target.value }))}
                      className="w-full border border-[#e8ddd4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#bc8e5c] bg-[#fdfaf7]"
                      placeholder="Ism Familiya" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9c7d6a] mb-1.5 flex items-center gap-1">
                      <Mail size={13} /> Email
                    </label>
                    <input value={profileForm.email}
                      onChange={e => setProfileForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full border border-[#e8ddd4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#bc8e5c] bg-[#fdfaf7]"
                      placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9c7d6a] mb-1.5 flex items-center gap-1">
                      <Phone size={13} /> Telefon
                    </label>
                    <input value={profileForm.phone}
                      onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                      className="w-full border border-[#e8ddd4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#bc8e5c] bg-[#fdfaf7]"
                      placeholder="+998 90 123 45 67" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9c7d6a] mb-1.5 flex items-center gap-1">
                      <Camera size={13} /> Avatar URL
                    </label>
                    <input value={profileForm.avatar}
                      onChange={e => setProfileForm(p => ({ ...p, avatar: e.target.value }))}
                      className="w-full border border-[#e8ddd4] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#bc8e5c] bg-[#fdfaf7]"
                      placeholder="https://..." />
                  </div>
                  <button onClick={saveProfile} disabled={loading}
                    className="w-full py-3 bg-[#bc8e5c] text-white rounded-xl font-semibold text-sm hover:bg-[#a67d50] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                    {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={16} />}
                    Saqlash
                  </button>
                </div>
              </div>
            )}

            {/* PAROL */}
            {tab === 'password' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#2c1a0e] text-lg mb-6">Parol o'zgartirish</h2>
                <div className="space-y-4">
                  {[
                    { key: 'currentPassword', label: 'Joriy parol',   show: showPasswords.current,  toggle: () => setShowPasswords(p => ({ ...p, current: !p.current })) },
                    { key: 'newPassword',     label: 'Yangi parol',   show: showPasswords.new,      toggle: () => setShowPasswords(p => ({ ...p, new: !p.new })) },
                    { key: 'confirmPassword', label: 'Parolni tasdiqlang', show: showPasswords.confirm, toggle: () => setShowPasswords(p => ({ ...p, confirm: !p.confirm })) },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-medium text-[#9c7d6a] mb-1.5">{field.label}</label>
                      <div className="relative">
                        <input
                          type={field.show ? 'text' : 'password'}
                          value={(passwordForm as any)[field.key]}
                          onChange={e => setPasswordForm(p => ({ ...p, [field.key]: e.target.value }))}
                          className="w-full border border-[#e8ddd4] rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-[#bc8e5c] bg-[#fdfaf7]"
                          placeholder="••••••••" />
                        <button type="button" onClick={field.toggle}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9c7d6a] hover:text-[#bc8e5c]">
                          {field.show ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  ))}

                  {passwordForm.newPassword && passwordForm.confirmPassword &&
                    passwordForm.newPassword !== passwordForm.confirmPassword && (
                    <p className="text-xs text-red-500">Parollar mos kelmaydi</p>
                  )}

                  <button onClick={savePassword} disabled={loading}
                    className="w-full py-3 bg-[#bc8e5c] text-white rounded-xl font-semibold text-sm hover:bg-[#a67d50] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                    {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Lock size={16} />}
                    Parolni o'zgartirish
                  </button>
                </div>
              </div>
            )}

            {/* BUYURTMALAR */}
            {tab === 'orders' && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 shadow-sm text-center">
                    <ShoppingBag size={48} className="text-[#e8ddd4] mx-auto mb-3" />
                    <p className="text-[#9c7d6a]">Buyurtmalar yo'q</p>
                    <button onClick={() => navigate('/products')}
                      className="mt-4 px-5 py-2 bg-[#bc8e5c] text-white rounded-xl text-sm font-semibold hover:bg-[#a67d50] transition-colors">
                      Xarid qilish
                    </button>
                  </div>
                ) : orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-bold text-[#2c1a0e] text-sm">#{order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-xs text-[#9c7d6a]">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${STATUS_LABELS[order.status]?.color}`}>
                          {STATUS_LABELS[order.status]?.label}
                        </span>
                        <p className="font-bold text-[#bc8e5c] mt-1">{Number(order.total).toLocaleString()} so'm</p>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {order.items?.map((item: any) => (
                        <div key={item.id} className="flex items-center gap-2 bg-[#f8f5f0] rounded-xl px-3 py-2">
                          <img src={item.product?.imageUrl} alt={item.product?.name}
                            className="w-8 h-8 rounded-lg object-cover" />
                          <div>
                            <p className="text-xs font-medium text-[#2c1a0e]">{item.product?.name}</p>
                            <p className="text-xs text-[#9c7d6a]">{item.quantity} ta</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}