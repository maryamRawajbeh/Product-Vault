export interface Product {
  id: string
  name: string
  price: number
  description: string
  createdAt: Date | string
  updatedAt: Date | string
}

export interface ProductFormData {
  name: string
  price: number
  description: string
}