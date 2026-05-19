import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Menu, X, Home, LogOut, UserCircle } from 'lucide-react' // UserCircle qo'shildi
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import clsx from 'clsx'

const navLinks = [
  { to: '/plans',    label: 'Uy Planlari' },
  { to: '/interior', label: 'Intererlar' },
  { to: '/products', label: 'Mahsulotlar' },
]

export default function Navbar() {
  const location = useLocation()
  const navigate  = useNavigate()
  const { user, isAuthenticated, logout } = useAuthStore()
  const { itemCount, toggleCart } = useCartStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const count = itemCount()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-sand-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center
                          group-hover:bg-primary-700 transition-colors">
            <Home size={16} className="text-white" />
          </div>
          <span className="font-display text-xl font-semibold text-sand-900">Hobi.uz</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200',
                location.pathname.startsWith(link.to)
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-sand-700 hover:bg-sand-50 hover:text-sand-900'
              )}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button onClick={toggleCart}
            className="relative p-2 rounded-xl text-sand-700 hover:bg-sand-50 transition-colors">
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary-600 text-white
                               text-[10px] font-body font-bold rounded-full flex items-center justify-center">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </button>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="relative">
              {/* Profile Toggle Button */}
              <button onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-sand-50 transition-colors">
                <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center">
                  <User size={14} className="text-primary-700" />
                </div>
                <span className="hidden sm:block text-sm font-body font-medium text-sand-800">
                  {user?.fullName?.split(' ')[0]}
                </span>
              </button>

              {/* Profile Dropdown Menu */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-warm-lg
                                 border border-sand-100 py-2 z-50 animate-fade-in">
                  
                  {/* User Info - Ismga bosilganda ham profilga o'tadi */}
                  <Link to="/profile" onClick={() => setProfileOpen(false)} 
                    className="block px-4 py-2 border-b border-sand-100 mb-1 hover:bg-sand-50 transition-colors">
                    <p className="text-sm font-body font-semibold text-sand-900">{user?.fullName}</p>
                    <p className="text-xs text-sand-500 truncate">{user?.email}</p>
                  </Link>

                  {/* Profilga o'tish linki (Yangi qo'shildi) */}
                  <Link to="/profile" onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-sand-700
                               hover:bg-sand-50 transition-colors">
                    <UserCircle size={16} className="text-sand-500" />
                    Shaxsiy ma'lumotlar
                  </Link>

                  <Link to="/orders" onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-sand-700
                               hover:bg-sand-50 transition-colors">
                    <ShoppingCart size={16} className="text-sand-500" />
                    Buyurtmalarim
                  </Link>

                  <button onClick={() => { logout(); setProfileOpen(false); navigate('/') }}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-red-600
                               hover:bg-red-50 transition-colors w-full text-left mt-1 border-t border-sand-50">
                    <LogOut size={15} /> Chiqish
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login" className="btn-ghost text-sm py-2">Kirish</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Ro'yxatdan o'tish</Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button className="md:hidden p-2 rounded-xl hover:bg-sand-50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-sand-100 bg-white px-4 py-3 space-y-1 animate-fade-in">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-body font-medium
                         text-sand-700 hover:bg-sand-50 transition-colors">
              {link.label}
            </Link>
          ))}
          {/* Mobile Profile Link */}
          {isAuthenticated && (
            <Link to="/profile" onClick={() => setMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-body font-medium
                         text-primary-600 hover:bg-primary-50 transition-colors">
              Mening profilim
            </Link>
          )}
          {!isAuthenticated && (
            <div className="pt-2 border-t border-sand-100 flex gap-2">
              <Link to="/login" onClick={() => setMenuOpen(false)}
                className="flex-1 btn-outline text-sm py-2 text-center">Kirish</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}
                className="flex-1 btn-primary text-sm py-2 text-center">Ro'yxatdan o'tish</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}