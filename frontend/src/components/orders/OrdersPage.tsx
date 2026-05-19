import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Package, Clock, CheckCircle, Truck, XCircle, Loader2, ShoppingBag } from 'lucide-react'
import api from '@/lib/api'
import { useAuthStore } from '@/store/authStore'
import type { Order, OrderStatus } from '@/types'

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: typeof Package }> = {
  pending:    { label: 'Kutilmoqda',    color: 'text-amber-600 bg-amber-50',   icon: Clock },
  confirmed:  { label: 'Tasdiqlandi',   color: 'text-blue-600 bg-blue-50',     icon: CheckCircle },
  processing: { label: 'Tayyorlanmoqda', color: 'text-purple-600 bg-purple-50', icon: Package },
  shipped:    { label: 'Yo\'lda',        color: 'text-indigo-600 bg-indigo-50', icon: Truck },
  delivered:  { label: 'Yetib keldi',   color: 'text-green-600 bg-green-50',   icon: CheckCircle },
  cancelled:  { label: 'Bekor qilindi', color: 'text-red-600 bg-red-50',       icon: XCircle },
}

export default function OrdersPage() {
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders/my')
      return data as Order[]
    },
    enabled: isAuthenticated,
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sand-50">
        <div className="text-center card p-10 max-w-sm mx-4">
          <Package size={48} className="text-sand-300 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-semibold text-sand-900 mb-2">Kirish talab etiladi</h2>
          <button onClick={() => navigate('/login')} className="btn-primary w-full mt-4">Kirish</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sand-50 pb-16">
      <div className="bg-white border-b border-sand-100 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="section-title mb-1">Buyurtmalarim</h1>
          <p className="text-sand-500 font-body">Barcha buyurtmalaringiz tarixi</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="animate-spin text-primary-600" />
          </div>
        ) : !orders?.length ? (
          <div className="text-center card p-16">
            <ShoppingBag size={56} className="text-sand-300 mx-auto mb-4" />
            <h2 className="font-display text-2xl font-semibold text-sand-800 mb-2">Buyurtma yo'q</h2>
            <p className="text-sand-500 font-body mb-6">Hali hech qanday buyurtma bermadingiz</p>
            <button onClick={() => navigate('/products')} className="btn-primary">
              Xarid qilish
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const status = statusConfig[order.status]
              const StatusIcon = status.icon
              return (
                <div key={order.id} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs font-body text-sand-400 mb-1">Buyurtma raqami</p>
                      <p className="font-mono text-sm font-semibold text-sand-800">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                    </div>
                    <span className={`badge ${status.color} flex items-center gap-1.5`}>
                      <StatusIcon size={13} /> {status.label}
                    </span>
                  </div>

                  {/* Items preview */}
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                    {order.items.slice(0, 4).map(item => (
                      <div key={item.id} className="relative flex-shrink-0">
                        <img src={item.product.imageUrl} alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-xl bg-sand-100" />
                        {item.quantity > 1 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white
                                           text-[10px] rounded-full flex items-center justify-center font-bold">
                            {item.quantity}
                          </span>
                        )}
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-16 h-16 bg-sand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-body font-semibold text-sand-500">
                          +{order.items.length - 4}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-sand-100">
                    <div>
                      <p className="text-xs text-sand-400 font-body">
                        {new Date(order.createdAt).toLocaleDateString('uz-UZ')}
                      </p>
                      <p className="font-display text-xl font-semibold text-sand-900">
                        {order.total.toLocaleString()} so'm
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-body text-sand-500">
                        {order.paymentMethod === 'cash' ? '💵 Naqd' :
                         order.paymentMethod === 'click' ? '📱 Click' : '💳 Payme'}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
