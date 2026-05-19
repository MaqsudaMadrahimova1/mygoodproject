import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingBag, Home, Users,
  LogOut, Trash2, Edit2, Plus, X, Check, ChevronDown,
  TrendingUp, Clock, AlertCircle, Menu
} from 'lucide-react'
import api from '@/lib/api'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

type Tab = 'dashboard' | 'products' | 'orders' | 'plans' | 'users'

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending:    { label: 'Kutilmoqda',   color: 'bg-yellow-100 text-yellow-700' },
  confirmed:  { label: 'Tasdiqlandi',  color: 'bg-blue-100 text-blue-700' },
  processing: { label: 'Jarayonda',    color: 'bg-purple-100 text-purple-700' },
  shipped:    { label: 'Yetkazilmoqda', color: 'bg-indigo-100 text-indigo-700' },
  delivered:  { label: 'Yetkazildi',   color: 'bg-green-100 text-green-700' },
  cancelled:  { label: 'Bekor',        color: 'bg-red-100 text-red-700' },
}

export default function AdminPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [tab, setTab] = useState<Tab>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [dashboard, setDashboard] = useState<any>(null)
  const [products, setProducts]   = useState<any[]>([])
  const [orders, setOrders]       = useState<any[]>([])
  const [plans, setPlans]         = useState<any[]>([])
  const [users, setUsers]         = useState<any[]>([])

  const [showProductModal, setShowProductModal] = useState(false)
  const [editingProduct, setEditingProduct]     = useState<any>(null)
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', category: '', imageUrl: '', inStock: true
  })

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/'); return }
    loadDashboard()
  }, [])

  useEffect(() => {
    if (tab === 'dashboard') loadDashboard()
    if (tab === 'products')  loadProducts()
    if (tab === 'orders')    loadOrders()
    if (tab === 'plans')     loadPlans()
    if (tab === 'users')     loadUsers()
  }, [tab])

  const loadDashboard = async () => {
    try { const { data } = await api.get('/admin/dashboard'); setDashboard(data) } catch {}
  }
  const loadProducts = async () => {
    try { const { data } = await api.get('/admin/products'); setProducts(data) } catch {}
  }
  const loadOrders = async () => {
    try { const { data } = await api.get('/admin/orders'); setOrders(data) } catch {}
  }
  const loadPlans = async () => {
    try { const { data } = await api.get('/admin/plans'); setPlans(data) } catch {}
  }
  const loadUsers = async () => {
    try { const { data } = await api.get('/admin/users'); setUsers(data) } catch {}
  }

  const openCreateProduct = () => {
    setEditingProduct(null)
    setProductForm({ name: '', description: '', price: '', category: '', imageUrl: '', inStock: true })
    setShowProductModal(true)
  }

  const openEditProduct = (p: any) => {
    setEditingProduct(p)
    setProductForm({ name: p.name, description: p.description, price: p.price, category: p.category, imageUrl: p.imageUrl, inStock: p.inStock })
    setShowProductModal(true)
  }

  const saveProduct = async () => {
    try {
      const payload = { ...productForm, price: Number(productForm.price) }
      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct.id}`, payload)
        toast.success('Mahsulot yangilandi')
      } else {
        await api.post('/admin/products', payload)
        toast.success('Mahsulot qo\'shildi')
      }
      setShowProductModal(false)
      loadProducts()
    } catch { toast.error('Xatolik yuz berdi') }
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('O\'chirishni tasdiqlaysizmi?')) return
    try { await api.delete(`/admin/products/${id}`); toast.success('O\'chirildi'); loadProducts() }
    catch { toast.error('Xatolik') }
  }

  const updateOrderStatus = async (id: string, status: string) => {
    try { await api.put(`/admin/orders/${id}/status`, { status }); toast.success('Status yangilandi'); loadOrders() }
    catch { toast.error('Xatolik') }
  }

  const deletePlan = async (id: string) => {
    if (!confirm('Planni o\'chirishni tasdiqlaysizmi?')) return
    try { await api.delete(`/admin/plans/${id}`); toast.success('Plan o\'chirildi'); loadPlans() }
    catch { toast.error('Xatolik') }
  }

  const updateUserRole = async (id: string, role: string) => {
    try { await api.put(`/admin/users/${id}/role`, { role }); toast.success('Role yangilandi'); loadUsers() }
    catch { toast.error('Xatolik') }
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard',       icon: LayoutDashboard },
    { id: 'products',  label: 'Mahsulotlar',      icon: Package },
    { id: 'orders',    label: 'Buyurtmalar',      icon: ShoppingBag },
    { id: 'plans',     label: 'Planlar',           icon: Home },
    { id: 'users',     label: 'Foydalanuvchilar', icon: Users },
  ]

  return (
    <div className="flex h-screen bg-[#f8f5f0] overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#2c1a0e] text-white flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#bc8e5c] rounded-xl flex items-center justify-center">
              <Home size={18} />
            </div>
            <div>
              <p className="font-bold text-sm">Hobi.uz</p>
              <p className="text-xs text-white/50">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setTab(item.id as Tab); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${tab === item.id ? 'bg-[#bc8e5c] text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={() => { logout(); navigate('/') }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all">
            <LogOut size={18} /> Chiqish
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-[#e8ddd4] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
              <Menu size={22} className="text-[#2c1a0e]" />
            </button>
            <h1 className="text-xl font-bold text-[#2c1a0e]">
              {navItems.find(n => n.id === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#9c7d6a]">
            <div className="w-8 h-8 bg-[#bc8e5c] rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user?.fullName?.[0]?.toUpperCase()}
            </div>
            <span className="hidden sm:block">{user?.fullName}</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">

          {/* DASHBOARD */}
          {tab === 'dashboard' && dashboard && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Foydalanuvchilar', value: dashboard.totalUsers,    icon: Users,       color: 'bg-blue-50 text-blue-600' },
                  { label: 'Buyurtmalar',       value: dashboard.totalOrders,   icon: ShoppingBag, color: 'bg-green-50 text-green-600' },
                  { label: 'Mahsulotlar',       value: dashboard.totalProducts, icon: Package,     color: 'bg-amber-50 text-amber-600' },
                  { label: 'Kutilmoqda',        value: dashboard.pendingOrders, icon: Clock,       color: 'bg-red-50 text-red-600' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                      <stat.icon size={20} />
                    </div>
                    <p className="text-2xl font-bold text-[#2c1a0e]">{stat.value}</p>
                    <p className="text-sm text-[#9c7d6a]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#2c1a0e] mb-4 flex items-center gap-2">
                  <TrendingUp size={18} className="text-[#bc8e5c]" /> So'nggi buyurtmalar
                </h2>
                <div className="space-y-3">
                  {dashboard.recentOrders?.map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-[#f0e8df] last:border-0">
                      <div>
                        <p className="text-sm font-semibold text-[#2c1a0e]">#{order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-xs text-[#9c7d6a]">{order.address?.fullName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#bc8e5c]">{Number(order.total).toLocaleString()} so'm</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_LABELS[order.status]?.color}`}>
                          {STATUS_LABELS[order.status]?.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MAHSULOTLAR */}
          {tab === 'products' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-[#9c7d6a]">{products.length} ta mahsulot</p>
                <button onClick={openCreateProduct}
                  className="flex items-center gap-2 bg-[#bc8e5c] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#a67d50] transition-colors">
                  <Plus size={16} /> Qo'shish
                </button>
              </div>
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#f8f5f0] text-[#9c7d6a]">
                    <tr>
                      <th className="text-left p-4">Mahsulot</th>
                      <th className="text-left p-4 hidden sm:table-cell">Kategoriya</th>
                      <th className="text-left p-4">Narx</th>
                      <th className="text-left p-4 hidden md:table-cell">Holat</th>
                      <th className="text-right p-4">Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-t border-[#f0e8df] hover:bg-[#fdfaf7]">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="font-medium text-[#2c1a0e] truncate max-w-[120px]">{p.name}</span>
                          </div>
                        </td>
                        <td className="p-4 hidden sm:table-cell text-[#9c7d6a]">{p.category}</td>
                        <td className="p-4 font-semibold text-[#bc8e5c]">{Number(p.price).toLocaleString()}</td>
                        <td className="p-4 hidden md:table-cell">
                          <span className={`px-2 py-1 rounded-full text-xs ${p.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {p.inStock ? 'Mavjud' : 'Tugagan'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => openEditProduct(p)} className="p-2 hover:bg-[#f0e8df] rounded-lg transition-colors">
                              <Edit2 size={15} className="text-[#bc8e5c]" />
                            </button>
                            <button onClick={() => deleteProduct(p.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 size={15} className="text-red-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BUYURTMALAR */}
          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-[#2c1a0e] text-sm">#{order.id.slice(0, 8).toUpperCase()}</p>
                      <p className="text-xs text-[#9c7d6a] mt-0.5">
                        {order.address?.fullName} · {order.address?.phone}
                      </p>
                      <p className="text-xs text-[#9c7d6a]">
                        {order.address?.city}, {order.address?.district}, {order.address?.street}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#bc8e5c]">{Number(order.total).toLocaleString()} so'm</p>
                      <p className="text-xs text-[#9c7d6a]">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-[#9c7d6a]">Status:</span>
                    {Object.keys(STATUS_LABELS).map(s => (
                      <button key={s} onClick={() => updateOrderStatus(order.id, s)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all border
                          ${order.status === s
                            ? STATUS_LABELS[s].color + ' border-transparent'
                            : 'bg-white text-[#9c7d6a] border-[#e8ddd4] hover:border-[#bc8e5c]'}`}>
                        {STATUS_LABELS[s].label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PLANLAR */}
          {tab === 'plans' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map(plan => (
                <div key={plan.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <img src={plan.imageUrl} alt={plan.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-[#2c1a0e] text-sm">{plan.name}</p>
                        <p className="text-xs text-[#9c7d6a] mt-1">{plan.rooms} xona · {plan.areaM2} m²</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block
                          ${plan.type === 'kvartira' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                          {plan.type}
                        </span>
                      </div>
                      <button onClick={() => deletePlan(plan.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={15} className="text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FOYDALANUVCHILAR */}
          {tab === 'users' && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-[#f8f5f0] text-[#9c7d6a]">
                  <tr>
                    <th className="text-left p-4">Foydalanuvchi</th>
                    <th className="text-left p-4 hidden sm:table-cell">Email</th>
                    <th className="text-left p-4 hidden md:table-cell">Holat</th>
                    <th className="text-left p-4">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-t border-[#f0e8df] hover:bg-[#fdfaf7]">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#bc8e5c] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {u.fullName?.[0]?.toUpperCase()}
                          </div>
                          <span className="font-medium text-[#2c1a0e]">{u.fullName}</span>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell text-[#9c7d6a]">{u.email}</td>
                      <td className="p-4 hidden md:table-cell">
                        <span className={`px-2 py-1 rounded-full text-xs ${u.isVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {u.isVerified ? 'Tasdiqlangan' : 'Tasdiqlanmagan'}
                        </span>
                      </td>
                      <td className="p-4">
                        <select value={u.role}
                          onChange={e => updateUserRole(u.id, e.target.value)}
                          className="text-xs border border-[#e8ddd4] rounded-lg px-2 py-1 bg-white text-[#2c1a0e] focus:outline-none focus:border-[#bc8e5c]">
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </main>
      </div>

      {/* Mahsulot Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-[#2c1a0e]">
                {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}
              </h2>
              <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-[#f0e8df] rounded-lg">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3">
              {[
                { key: 'name',        label: 'Nomi',       type: 'text' },
                { key: 'price',       label: 'Narx (so\'m)', type: 'number' },
                { key: 'category',    label: 'Kategoriya', type: 'text' },
                { key: 'imageUrl',    label: 'Rasm URL',   type: 'text' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-xs font-medium text-[#9c7d6a] mb-1">{field.label}</label>
                  <input type={field.type} value={(productForm as any)[field.key]}
                    onChange={e => setProductForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                    className="w-full border border-[#e8ddd4] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#bc8e5c]" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-[#9c7d6a] mb-1">Tavsif</label>
                <textarea value={productForm.description} rows={2}
                  onChange={e => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full border border-[#e8ddd4] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#bc8e5c] resize-none" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={productForm.inStock}
                  onChange={e => setProductForm(prev => ({ ...prev, inStock: e.target.checked }))}
                  className="w-4 h-4 accent-[#bc8e5c]" />
                <span className="text-sm text-[#2c1a0e]">Mavjud (inStock)</span>
              </label>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowProductModal(false)}
                className="flex-1 py-2.5 border border-[#e8ddd4] rounded-xl text-sm font-medium text-[#9c7d6a] hover:bg-[#f8f5f0] transition-colors">
                Bekor
              </button>
              <button onClick={saveProduct}
                className="flex-1 py-2.5 bg-[#bc8e5c] text-white rounded-xl text-sm font-semibold hover:bg-[#a67d50] transition-colors flex items-center justify-center gap-2">
                <Check size={16} /> Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}