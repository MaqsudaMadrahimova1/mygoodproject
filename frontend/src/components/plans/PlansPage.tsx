import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Home, Bath, Square, ArrowRight, Loader2, Building2, TreePine } from 'lucide-react'
import api from '@/lib/api'
import type { HousePlan } from '@/types'

type PlanType = 'kvartira' | 'hovli'

const fetchPlans = async (type: PlanType): Promise<HousePlan[]> => {
  const { data } = await api.get(`/plans?type=${type}`)
  return data
}

const demoKvartiraPlans: HousePlan[] = [
  {
    id: 'k1',
    name: 'Studio kvartira',
    areaM2: 35,
    rooms: 1,
    bathrooms: 1,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    description: 'Zamonaviy studio — ochiq makonli yagona xona',
    tags: ['Minimalist', 'Studio'],
    type: 'kvartira',
  },
  {
    id: 'k2',
    name: '2 xonali kvartira',
    areaM2: 65,
    rooms: 2,
    bathrooms: 1,
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    description: 'Qulay 2 xonali kvartira, alohida yotoq xona bilan',
    tags: ['Oila', 'Qulay'],
    type: 'kvartira',
  },
  {
    id: 'k3',
    name: '3 xonali kvartira',
    areaM2: 90,
    rooms: 3,
    bathrooms: 2,
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    description: 'Keng 3 xonali kvartira — oilaviy yashash uchun ideal',
    tags: ['Keng', 'Oila'],
    type: 'kvartira',
  },
  {
    id: 'k4',
    name: '4 xonali kvartira',
    areaM2: 130,
    rooms: 4,
    bathrooms: 2,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    description: 'Premium 4 xonali kvartira, panoramik ko\'rinish',
    tags: ['Lux', 'Premium'],
    type: 'kvartira',
  },
  {
    id: 'k5',
    name: 'Penthouse',
    areaM2: 200,
    rooms: 5,
    bathrooms: 3,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    description: 'Panoramik penthouse — shahar manzarasi bilan',
    tags: ['Lux', 'Penthouse'],
    type: 'kvartira',
  },
  {
    id: 'k6',
    name: 'Duplex',
    areaM2: 160,
    rooms: 4,
    bathrooms: 3,
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    description: 'Ikki qavatli duplex kvartira — maxsus dizayn',
    tags: ['Duplex', 'Zamonaviy'],
    type: 'kvartira',
  },
]

const demoHovliPlans: HousePlan[] = [
  {
    id: 'h1',
    name: '3 sotix, 4 xonali hovli',
    areaM2: 100,
    rooms: 4,
    bathrooms: 1,
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    description: 'Tashqi bog\' bilan qulay oilaviy hovli uyi',
    tags: ['Oila', "An'anaviy", 'Bir qavatli'],
    type: 'hovli',
  },
  {
    id: 'h2',
    name: '5 sotix, 6 xonali zamonaviy villa',
    areaM2: 210,
    rooms: 6,
    bathrooms: 3,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    description: 'Zamonaviy arxitektura uslubida, ochiq terrasali villa',
    tags: ['Lux', 'Modern', 'Ochiq terrasa'],
    type: 'hovli',
  },
  {
    id: 'h3',
    name: '8 sotix, 7 xonali hovli',
    areaM2: 280,
    rooms: 7,
    bathrooms: 4,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    description: 'Basseyinli, keng oila uchun ikki qavatli hovli',
    tags: ['Keng oila', 'Basseyin', 'Ikki qavatli'],
    type: 'hovli',
  },
  {
    id: 'h4',
    name: '4 sotix, 5 xonali uy',
    areaM2: 150,
    rooms: 5,
    bathrooms: 2,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    description: 'Klassik uslubdagi qulay oilaviy uy',
    tags: ['Klassik', 'Qulay'],
    type: 'hovli',
  },
  {
    id: 'h5',
    name: '6 sotix, 6 xonali villa',
    areaM2: 240,
    rooms: 6,
    bathrooms: 3,
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
    description: 'Yashil bog\'li, hashamatli villa loyihasi',
    tags: ['Villa', 'Bog\'li', 'Lux'],
    type: 'hovli',
  },
  {
    id: 'h6',
    name: '10 sotix, 8 xonali rezidensiya',
    areaM2: 400,
    rooms: 8,
    bathrooms: 5,
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    description: 'Premium rezidensiya — maksimal qulaylik va hashamat',
    tags: ['Premium', 'Rezidensiya', 'Lux'],
    type: 'hovli',
  },
]

export default function PlansPage() {
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<PlanType>('kvartira')

  const { data: plans, isLoading } = useQuery({
    queryKey: ['plans', activeType],
    queryFn: () => fetchPlans(activeType),
  })

  const displayPlans = plans ?? (activeType === 'kvartira' ? demoKvartiraPlans : demoHovliPlans)

  return (
    <div className="min-h-screen bg-[#fdfaf7] pb-16">
      {/* Header */}
      <div className="bg-white border-b border-sand-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#f5ede3] text-[#bc8e5c] mb-4">
            1-qadam
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2c1a0e] mb-3 font-serif">
            Uy planini tanlang
          </h1>
          <p className="text-[#9c7d6a] max-w-lg mx-auto text-sm sm:text-base">
            Xona miqdori va maydoniga qarab o'zingizga mos rejani tanlang.
            Keyin interer stilini belgilaymiz.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex bg-[#2c1a0e] rounded-full p-1 gap-1">
            <button
              onClick={() => setActiveType('kvartira')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeType === 'kvartira'
                  ? 'bg-[#fdfaf7] text-[#2c1a0e] shadow-sm'
                  : 'text-[#c8a98a] hover:text-white'
              }`}
            >
              <Building2 size={16} />
              Kvartira
            </button>
            <button
              onClick={() => setActiveType('hovli')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeType === 'hovli'
                  ? 'bg-[#fdfaf7] text-[#2c1a0e] shadow-sm'
                  : 'text-[#c8a98a] hover:text-white'
              }`}
            >
              <TreePine size={16} />
              Hovli
            </button>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="animate-spin text-[#bc8e5c]" />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPlans.map((plan, i) => (
              <button
                key={plan.id}
                onClick={() => navigate(`/interior?planId=${plan.id}`)}
                className="bg-white rounded-2xl text-left group overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={plan.imageUrl}
                    alt={plan.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#2c1a0e] mb-3">
                    {plan.name}
                  </h3>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-[#9c7d6a] mb-3">
                    <span className="flex items-center gap-1">
                      <Square size={13} className="text-[#bc8e5c]" />
                      {plan.areaM2} m²
                    </span>
                    <span className="flex items-center gap-1">
                      <Home size={13} className="text-[#bc8e5c]" />
                      {plan.rooms} xona
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath size={13} className="text-[#bc8e5c]" />
                      {plan.bathrooms} hammom
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {plan.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f5ede3] text-[#9c7d6a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-[#bc8e5c] text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                    Interer tanlash <ArrowRight size={15} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}