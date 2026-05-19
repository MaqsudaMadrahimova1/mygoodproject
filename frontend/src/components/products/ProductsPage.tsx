import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { ShoppingCart, Star, Filter, Search, Loader2, Heart } from 'lucide-react'
import { useState } from 'react'
import api from '@/lib/api'
import { useCartStore } from '@/store/cartStore'
import type { Product, ProductCategory } from '@/types'

const categories: { value: string; label: string }[] = [
  { value: '',            label: 'Barchasi' },
  { value: 'furniture',  label: 'Mebel' },
  { value: 'lighting',   label: 'Yoritish' },
  { value: 'decor',      label: 'Dekor' },
  { value: 'textiles',   label: 'To\'qimachilik' },
  { value: 'flooring',   label: 'Pol qoplamalari' },
]

const sortOptions = [
  { value: 'recommended', label: 'Tavsiya etilgan' },
  { value: 'price_asc',   label: 'Arzondan qimmatga' },
  { value: 'price_desc',  label: 'Qimmatdan arzonga' },
  { value: 'rating',      label: 'Reyting bo\'yicha' },
]

const demoProducts: Product[] = [
  { id: '1', name: 'Milano Divan', price: 4200000, originalPrice: 5100000, category: 'furniture',
    brand: 'IKEA', rating: 4.8, reviewCount: 124, inStock: true, styleId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80',
    images: [], description: 'Zamonaviy minimalist divan', tags: ['Minimalizm', 'Zamonaviy'] },
  { id: '2', name: 'Pendo Lampa', price: 890000, category: 'lighting',
    brand: 'Philips', rating: 4.6, reviewCount: 89, inStock: true, styleId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&q=80',
    images: [], description: 'Skandinaviya uslubidagi asma chiroq', tags: ['Skandinaviya'] },
  { id: '3', name: 'Rustik Stol', price: 1800000, category: 'furniture',
    brand: 'WoodArt', rating: 4.9, reviewCount: 210, inStock: true, styleId: '2',
    imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&q=80',
    images: [], description: 'Qo\'lda yasalgan eman stol', tags: ['Tabiat', 'Klassik'] },
  { id: '4', name: 'Pamuk Gilam', price: 2300000, originalPrice: 2900000, category: 'textiles',
    brand: 'TexStyle', rating: 4.7, reviewCount: 67, inStock: true, styleId: '2',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    images: [], description: '100% tabiy paxta gilam', tags: ['Boho', 'Tabiat'] },
  { id: '5', name: 'Metal Javon', price: 1100000, category: 'furniture',
    brand: 'MetalHome', rating: 4.5, reviewCount: 45, inStock: false, styleId: '3',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&q=80',
    images: [], description: 'Industrial uslubidagi metall javon', tags: ['Industrial'] },
  { id: '6', name: 'Marmor Vaza', price: 450000, category: 'decor',
    brand: 'DekorUz', rating: 4.4, reviewCount: 33, inStock: true, styleId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1616627451515-cbc80e5ece7a?w=500&q=80',
    images: [], description: 'Tabiiy marmor vaza', tags: ['Klassik', 'Lux'] },
  { id: '7', name: 'Velvet Kreslo', price: 2700000, category: 'furniture',
    brand: 'LuxSeat', rating: 4.9, reviewCount: 156, inStock: true, styleId: '4',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80',
    images: [], description: 'Hashamatli velvet kreslо', tags: ['Klassik', 'Lux'] },
  { id: '8', name: 'Smart Spot Light', price: 320000, category: 'lighting',
    brand: 'SmartHome', rating: 4.3, reviewCount: 78, inStock: true, styleId: '6',
    imageUrl: 'https://images.unsplash.com/photo-1573297888822-43f4c89f0a78?w=500&q=80',
    images: [], description: 'Wi-Fi boshqariladigan spot lampa', tags: ['Smart', 'Zamonaviy'] },
]

export default function ProductsPage() {
  const [params] = useSearchParams()
  const styleId    = params.get('styleId') || ''
  const { addItem } = useCartStore()

  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('')
  const [sort,     setSort]     = useState('recommended')
  const [wishlisted, setWishlisted] = useState<Set<string>>(new Set())

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', styleId, category],
    queryFn: async () => {
      const q = new URLSearchParams()
      if (styleId)  q.set('styleId', styleId)
      if (category) q.set('category', category)
      const { data } = await api.get(`/products?${q}`)
      return data as Product[]
    }
  })

  const display = (products && products.length > 0 ? products : demoProducts)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => !category || p.category === category)
    .sort((a, b) => {
      if (sort === 'price_asc')  return a.price - b.price
      if (sort === 'price_desc') return b.price - a.price
      if (sort === 'rating')     return b.rating - a.rating
      return 0
    })

  const toggleWish = (id: string) => {
    setWishlisted(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  return (
    <div className="min-h-screen bg-sand-50 pb-16">
      <div className="bg-white border-b border-sand-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge bg-primary-100 text-primary-700 mb-4 inline-flex">3-qadam</span>
          <h1 className="section-title mb-3">
            {styleId ? 'Sizga mos mahsulotlar' : 'Barcha mahsulotlar'}
          </h1>
          <p className="text-sand-500 font-body max-w-lg mx-auto">
            Tanlangan interer stilingizga mos mahsulotlar. Savatga qo'shing!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 bg-white p-4 rounded-2xl border border-sand-100 shadow-card">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="input-field pl-9 py-2.5 text-sm" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-sand-400" />
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="input-field py-2.5 text-sm w-auto pr-8">
              {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="input-field py-2.5 text-sm w-auto pr-8">
            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {categories.map(c => (
            <button key={c.value}
              onClick={() => setCategory(c.value)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium
                         transition-all duration-200 ${
                category === c.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-sand-700 border border-sand-200 hover:border-primary-300'
              }`}>
              {c.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="animate-spin text-primary-600" />
          </div>
        ) : (
          <>
            <p className="text-sm text-sand-500 font-body mb-4">{display.length} ta mahsulot topildi</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {display.map((product, i) => (
                <div key={product.id}
                  className="card group overflow-hidden animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-sand-100">
                    <img src={product.imageUrl} alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                        <span className="badge bg-red-100 text-red-600">Tugagan</span>
                      </div>
                    )}
                    {product.originalPrice && (
                      <div className="absolute top-3 left-3">
                        <span className="badge bg-red-500 text-white">
                          -{Math.round((1 - product.price/product.originalPrice)*100)}%
                        </span>
                      </div>
                    )}
                    <button onClick={() => toggleWish(product.id)}
                      className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full
                                 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200
                                 hover:scale-110">
                      <Heart size={16}
                        className={wishlisted.has(product.id) ? 'text-red-500 fill-red-500' : 'text-sand-400'} />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-xs text-sand-400 font-body mb-1">{product.brand}</p>
                    <h3 className="font-display text-base font-semibold text-sand-900 mb-1 truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-3">
                      <Star size={13} className="text-primary-500 fill-primary-500" />
                      <span className="text-xs font-body text-sand-600">{product.rating}</span>
                      <span className="text-xs text-sand-400">({product.reviewCount})</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-display text-lg font-semibold text-sand-900">
                        {product.price.toLocaleString()} so'm
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-sand-400 line-through font-body">
                          {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => addItem(product)}
                      disabled={!product.inStock}
                      className="w-full btn-primary py-2.5 text-sm disabled:opacity-50
                                 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      <ShoppingCart size={15} />
                      {product.inStock ? 'Savatga' : 'Tugagan'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
