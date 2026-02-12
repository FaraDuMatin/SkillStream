export interface Item {
  id: number
  name: string
  description: string | null
  price: number
  createdAt: string
}

export interface CreateItemDto {
  name: string
  description: string
  price: number
}

export interface UpdateItemDto {
  name: string
  description: string
  price: number
}
