import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useNavigate } from 'react-router-dom'

export default function CartSidebar() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total } = useCartStore()
  const navigate = useNavigate()
  const totalPrice = total()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
           onClick={toggleCart} />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50
                      shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-primary-600" />
            <h2 className="font-display text-xl font-semibold text-sand-900">Savat</h2>
            {items.length > 0 && (
              <span className="badge bg-primary-100 text-primary-700">{items.length} ta</span>
            )}
          </div>
          <button onClick={toggleCart}
            className="p-2 rounded-xl hover:bg-sand-50 transition-colors">
            <X size={20} className="text-sand-600" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-20 h-20 bg-sand-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-sand-400" />
              </div>
              <p className="font-display text-xl text-sand-700 mb-2">Savat bo'sh</p>
              <p className="text-sm text-sand-500 mb-6">Mahsulotlarni savatga qo'shing</p>
              <button onClick={toggleCart}
                className="btn-primary">Xarid qilish</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id}
                className="flex gap-3 p-3 bg-sand-50 rounded-2xl">
                <img src={item.product.imageUrl} alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-xl flex-shrink-0 bg-sand-200" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body font-semibold text-sand-900 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-sand-500 mb-2">{item.product.brand}</p>
                  <p className="text-primary-600 font-body font-semibold text-sm">
                    {(item.product.price * item.quantity).toLocaleString()} so'm
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 bg-white rounded-lg border border-sand-200">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-sand-50 rounded-l-lg transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-sand-50 rounded-r-lg transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50
                                 rounded-lg transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-sand-100 space-y-4 bg-white">
            <div className="flex justify-between items-center">
              <span className="font-body text-sand-600">Jami:</span>
              <span className="font-display text-2xl font-semibold text-sand-900">
                {totalPrice.toLocaleString()} so'm
              </span>
            </div>
            <button
              onClick={() => { toggleCart(); navigate('/checkout') }}
              className="w-full btn-primary text-base py-4 rounded-2xl">
              Buyurtma berish
            </button>
          </div>
        )}
      </div>
    </>
  )
}
