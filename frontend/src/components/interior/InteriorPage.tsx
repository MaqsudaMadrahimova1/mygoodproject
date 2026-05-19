import { useQuery } from '@tanstack/react-query'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Loader2, Check } from 'lucide-react'
import { useState } from 'react'
import api from '@/lib/api'
import type { InteriorStyle } from '@/types'

const demoStyles: InteriorStyle[] = [
  { id: '1', name: 'Minimalizm', primaryColor: '#f5f5f5', accentColor: '#222',
    description: 'Kamroq — ko\'proq. Toza chiziqlar, neytraл ranglar, faqat zarur narsalar.',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80',
             'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80'],
    planId: '', tags: ['Toza', 'Zamonaviy', 'Oddiy'] },
  { id: '2', name: 'Skandinaviya', primaryColor: '#f0ede8', accentColor: '#7a9e7e',
    description: 'Tabiiy materiallar, yorug\' makon va issiq to\'qimalar.',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',
             'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=80'],
    planId: '', tags: ['Tabiat', 'Issiq', 'Oilali'] },
  { id: '3', name: 'Industrial', primaryColor: '#2a2a2a', accentColor: '#c87941',
    description: 'Ochiq beton, metall va yog\'och — shahar ruhiyati.',
    images: ['https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=700&q=80',
             'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&q=80'],
    planId: '', tags: ['Urban', 'Qo\'pol', 'Erkak'] },
  { id: '4', name: 'Klassik', primaryColor: '#f8f3ec', accentColor: '#8b6914',
    description: 'Oltin detallari, boy to\'qimalar va simmetrik tartib.',
    images: ['https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=700&q=80',
             'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&q=80'],
    planId: '', tags: ['Hashamat', 'Elegant', 'Oltin'] },
  { id: '5', name: 'Boho', primaryColor: '#e8d5b0', accentColor: '#c05c40',
    description: 'Erkin ruh, aralash to\'qimalar, o\'simliklar va rang-barang dekor.',
    images: ['https://images.unsplash.com/photo-1615529328331-f8917597711f?w=700&q=80',
             'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&q=80'],
    planId: '', tags: ['Ijodiy', 'Erkin', 'Ranglar'] },
  { id: '6', name: 'Zamonaviy', primaryColor: '#e8ecf0', accentColor: '#2563eb',
    description: 'Aqlli texnologiyalar, toza dizayn va funksionallik.',
    images: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=700&q=80',
             'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&q=80'],
    planId: '', tags: ['Smart', 'Texno', 'Futuristik'] },
]

export default function InteriorPage() {
  const [params] = useSearchParams()
  const navigate   = useNavigate()
  const planId     = params.get('planId') || ''
  const [selected, setSelected] = useState<string | null>(null)

  const { data: styles } = useQuery({
    queryKey: ['interiors', planId],
    queryFn: async () => {
      const { data } = await api.get(`/interiors${planId ? `?planId=${planId}` : ''}`)
      return data as InteriorStyle[]
    }
  })
  const display = styles ?? demoStyles

  const handleSelect = (id: string) => {
    setSelected(id)
    setTimeout(() => navigate(`/products?styleId=${id}`), 600)
  }

  return (
    <div className="min-h-screen bg-sand-50 pb-16">
      <div className="bg-white border-b border-sand-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge bg-primary-100 text-primary-700 mb-4 inline-flex">2-qadam</span>
          <h1 className="section-title mb-3">Interer stilini tanlang</h1>
          <p className="text-sand-500 font-body max-w-lg mx-auto">
            O'zingizga yoqqan atmosfera va uslubni tanlang —
            so'ng siz uchun mahsulotlar tavsiya etamiz.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {display.map((style, i) => (
            <button key={style.id} onClick={() => handleSelect(style.id)}
              className={`card text-left group overflow-hidden transition-all duration-300
                         animate-fade-up ${selected === style.id ? 'ring-2 ring-primary-500' : ''}`}
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}>
              {/* Main image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={style.images[0]} alt={style.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {selected === style.id && (
                  <div className="absolute inset-0 bg-primary-600/20 flex items-center justify-center">
                    <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center animate-fade-in">
                      <Check size={28} className="text-white" />
                    </div>
                  </div>
                )}
                {/* Color accent bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1"
                     style={{ backgroundColor: style.accentColor }} />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-xl font-semibold text-sand-900">{style.name}</h3>
                  <div className="flex gap-1 ml-2 flex-shrink-0">
                    <div className="w-5 h-5 rounded-full border border-sand-200"
                         style={{ backgroundColor: style.primaryColor }} />
                    <div className="w-5 h-5 rounded-full border border-sand-200"
                         style={{ backgroundColor: style.accentColor }} />
                  </div>
                </div>
                <p className="text-sm font-body text-sand-500 mb-3 leading-relaxed">{style.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {style.tags.map(tag => (
                    <span key={tag} className="badge bg-sand-100 text-sand-600">{tag}</span>
                  ))}
                </div>
                {/* Thumbnail strip */}
                {style.images[1] && (
                  <div className="flex gap-2">
                    <img src={style.images[1]} alt="" className="w-16 h-12 object-cover rounded-lg" />
                  </div>
                )}
                <div className="mt-4 flex items-center gap-2 text-primary-600 text-sm font-body font-semibold
                                group-hover:gap-3 transition-all">
                  Mahsulotlarni ko'rish <ArrowRight size={16} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
