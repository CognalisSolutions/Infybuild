export enum ProcessType {
  CNC_MACHINING = 'CNC_MACHINING',
  PRINTING_3D = 'PRINTING_3D',
  SHEET_METAL = 'SHEET_METAL',
  INJECTION_MOULDING = 'INJECTION_MOULDING',
  DIE_CASTING = 'DIE_CASTING',
  VACUUM_CASTING = 'VACUUM_CASTING',
  COMPRESSION_MOULDING = 'COMPRESSION_MOULDING',
}

export enum QuoteStatus {
  DRAFT = 'DRAFT',
  QUOTED = 'QUOTED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  IN_PRODUCTION = 'IN_PRODUCTION',
  QUALITY_CHECK = 'QUALITY_CHECK',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  company?: string
  gstin?: string
  address?: string
  city?: string
  state: string
  pincode?: string
  role: string
  createdAt: string
  updatedAt: string
}

export interface PartnerProfile {
  id: string
  userId: string
  companyName: string
  description?: string
  capabilities: string
  materials?: string
  certifications?: string
  location?: string
  city?: string
  state?: string
  pincode?: string
  isVerified: boolean
  rating: number
  totalOrders: number
}

export interface QuoteItem {
  id: string
  fileName: string
  fileUrl?: string
  process: string
  material: string
  finish?: string
  quantity: number
  unitPrice: number
  totalPrice: number
  leadTimeDays: number
  specs?: string
}

export interface Quote {
  id: string
  quoteNumber: string
  status: string
  totalAmount: number
  currency: string
  notes?: string
  items: QuoteItem[]
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  orderNumber: string
  status: string
  totalAmount: number
  currency: string
  shippingAddress?: string
  trackingNumber?: string
  estimatedDelivery?: string
  quote?: Quote
  createdAt: string
  updatedAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phone?: string
  company?: string
  gstin?: string
  address?: string
  city?: string
  state?: string
  pincode?: string
  role?: string
}

export interface QuoteRequest {
  items: {
    fileName: string
    fileUrl?: string
    process: string
    material: string
    finish?: string
    quantity: number
    specs?: string
  }[]
  notes?: string
}

export interface UploadedFile {
  id: string
  fileName: string
  originalName: string
  fileSize: number
  fileType: string
  filePath: string
}
