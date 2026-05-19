import { Link } from 'react-router-dom'
import { ArrowRight, Star, Home, Palette, Package, ShieldCheck } from 'lucide-react'

const features = [
  { icon: Home,       title: 'Uy planlarini tanlang',      desc: 'Turli xona miqdori va maydondagi rejalar' },
  { icon: Palette,    title: 'Interer stilini belgilang',   desc: 'Minimalizm, klassik, zamonaviy va boshqalar' },
  { icon: Package,    title: 'Mahsulotlar tavsiyasi',       desc: 'Sizning stilingizga mos mebel va dekor' },
  { icon: ShieldCheck, title: 'Ishonchli yetkazib berish',  desc: 'Butun O\'zbekiston bo\'ylab' },
]

const testimonials = [
  { name: 'Dilnoza X.',    text: 'Yangi uyim uchun juda qulay platforma. Hamma narsa bir joyda!', rating: 5 },
  { name: 'Jasur M.',      text: 'Interyer tanlash juda oson. Tavsiya etilgan mahsulotlar ajoyib.', rating: 5 },
  { name: 'Malika O.',     text: 'Tez va sifatli yetkazib berish. Yana qaytaman!', rating: 5 },
]

const categories = [
  { label: 'Mebel',    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { label: 'Yoritish', img: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=80' },
  { label: 'Dekor',    img: 'https://images.unsplash.com/photo-1616627451515-cbc80e5ece7a?w=400&q=80' },
  { label: 'To\'qimachilik', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sand-50 via-primary-50/30 to-sand-100 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="page-enter">
            <span className="badge bg-primary-100 text-primary-700 mb-6 inline-flex">
              ✨ O'zbekistondagi eng yaxshi interer platformasi
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-sand-900 leading-tight mb-6">
              Orzuingizdagi<br />
              <span className="text-primary-600">uyni</span> yarating
            </h1>
            <p className="text-lg text-sand-600 font-body leading-relaxed mb-8 max-w-md">
              Uy planini tanlab, o'zingizga yoqqan interer stilini belgilang —
              biz esa mos mahsulotlarni tavsiya etamiz.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/plans" className="btn-primary flex items-center gap-2 text-base py-3.5 px-7">
                Boshlash <ArrowRight size={18} />
              </Link>
              <Link to="/interior" className="btn-outline text-base py-3.5 px-7">
                Intererlarni ko'rish
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-8 pt-8 border-t border-sand-200">
              {[['500+', 'Mahsulot'], ['50+', 'Interer stil'], ['1000+', 'Baxtli mijoz']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-bold text-primary-600">{n}</div>
                  <div className="text-xs font-body text-sand-500">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square max-w-lg ml-auto">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
                alt="Zamonaviy interyer"
                className="w-full h-full object-cover rounded-3xl shadow-warm-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-warm flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Star size={20} className="text-primary-600 fill-primary-600" />
                </div>
                <div>
                  <div className="font-display font-semibold text-sand-900">4.9 / 5</div>
                  <div className="text-xs text-sand-500 font-body">Mijozlar bahosi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="section-title mb-4">Qanday ishlaydi?</h2>
          <p className="text-sand-500 font-body max-w-xl mx-auto">
            To'rtta oddiy qadam bilan orzuingizdagi intererni yarating
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={f.title} className="card p-6 text-center group cursor-default">
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center
                              mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                <f.icon size={24} className="text-primary-600" />
              </div>
              <div className="font-body text-xs font-semibold text-primary-500 mb-2">0{i + 1}</div>
              <h3 className="font-display text-lg font-semibold text-sand-900 mb-2">{f.title}</h3>
              <p className="text-sm font-body text-sand-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="section-title">Kategoriyalar</h2>
            <Link to="/products" className="btn-ghost flex items-center gap-1 text-sm">
              Barchasi <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <Link key={cat.label} to={`/products?category=${cat.label.toLowerCase()}`}
                className="relative overflow-hidden rounded-2xl aspect-square group">
                <img src={cat.img} alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="font-display text-white text-lg font-semibold">{cat.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="section-title text-center mb-12">Mijozlarimiz fikri</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="card p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-primary-500 fill-primary-500" />
                ))}
              </div>
              <p className="font-body text-sand-700 leading-relaxed mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-body font-semibold text-sm">
                    {t.name[0]}
                  </span>
                </div>
                <span className="font-body font-semibold text-sand-800 text-sm">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600 mx-4 sm:mx-6 rounded-3xl mb-8 max-w-7xl md:mx-auto">
        <div className="text-center px-6">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Bugun boshlang!
          </h2>
          <p className="text-primary-100 font-body mb-8 max-w-md mx-auto">
            Ro'yxatdan o'ting va birinchi buyurtmangizda 10% chegirma oling
          </p>
          <Link to="/register"
            className="inline-flex items-center gap-2 bg-white text-primary-700
                       px-8 py-4 rounded-2xl font-body font-semibold text-base
                       hover:bg-primary-50 transition-colors shadow-warm-lg">
            Bepul ro'yxatdan o'tish <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
