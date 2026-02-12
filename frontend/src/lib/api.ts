import axios from 'axios'
import { Item, CreateItemDto, UpdateItemDto } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getItems = async (): Promise<Item[]> => {
  const response = await api.get<Item[]>('/items')
  return response.data
}

export const getItem = async (id: number): Promise<Item> => {
  const response = await api.get<Item>(`/items/${id}`)
  return response.data
}

export const createItem = async (item: CreateItemDto): Promise<Item> => {
  const response = await api.post<Item>('/items', item)
  return response.data
}

export const updateItem = async (id: number, item: UpdateItemDto): Promise<Item> => {
  const response = await api.put<Item>(`/items/${id}`, item)
  return response.data
}

export const deleteItem = async (id: number): Promise<void> => {
  await api.delete(`/items/${id}`)
}

export default api
