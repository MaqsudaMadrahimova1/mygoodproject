import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'

import Navbar       from '@/components/layout/Navbar'
import AdminPage from '@/pages/AdminPage'
import VerifyEmail from '@/components/auth/VerifyEmail'
import CartSidebar from '@/components/layout/CartSidebar'
import HomePage     from '@/components/home/HomePage'
import LoginPage    from '@/components/auth/LoginPage'
import ProfilePage from '@/pages/ProfilePage'
import RegisterPage from '@/components/auth/RegisterPage'
import PlansPage    from '@/components/plans/PlansPage'
import InteriorPage from '@/components/interior/InteriorPage'
import ProductsPage from '@/components/products/ProductsPage'
import CheckoutPage from '@/components/orders/CheckoutPage'
import OrdersPage   from '@/components/orders/OrdersPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5,
    }
  }
})

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <CartSidebar />
      <main>{children}</main>
    </>
  )
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: "'DM Sans', sans-serif",
              borderRadius: '12px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
            },
            success: { iconTheme: { primary: '#c8821e', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* Auth pages — no navbar */}
          <Route path="/login"    element={<AuthLayout><LoginPage /></AuthLayout>} />
          <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
          <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />
          <Route path="/verify-email" element={<AuthLayout><VerifyEmail /></AuthLayout>} />
        

          {/* Main app */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/plans"    element={<Layout><PlansPage /></Layout>} />
          <Route path="/interior" element={<Layout><InteriorPage /></Layout>} />
          <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
          <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
          <Route path="/orders"   element={<Layout><OrdersPage /></Layout>} />
          <Route path="/admin" element={<AuthLayout><AdminPage /></AuthLayout>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
