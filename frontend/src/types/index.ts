// Auth
export interface User {
  id: string
  email: string
  fullName: string
  phone?: string
  avatar?: string
  createdAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
  fullName: string
  phone?: string
}

// House Plans
export interface HousePlan {
  id: string
  name: string
  areaM2: number
  rooms: number
  bathrooms: number
  imageUrl: string
  description: string
  tags: string[]
}

// Interior
export interface InteriorStyle {
  id: string
  name: string
  description: string
  images: string[]
  primaryColor: string
  accentColor: string
  planId: string
  tags: string[]
}

// Products
export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: string
  imageUrl: string
  images: string[]
  description: string
  brand: string
  inStock: boolean
  rating: number
  reviewCount: number
  styleId?: string
  tags: string[]
}

export type ProductCategory =
  | 'furniture'
  | 'lighting'
  | 'decor'
  | 'textiles'
  | 'flooring'
  | 'wallcovering'

// Cart
export interface CartItem {
  id: string
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

// Orders
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  id: string
  product: Product
  quantity: number
  price: number
}

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  address: DeliveryAddress
  createdAt: string
  updatedAt: string
  paymentMethod: string
  notes?: string
}

export interface DeliveryAddress {
  fullName: string
  phone: string
  city: string
  district: string
  street: string
  apartment?: string
}

// API
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
