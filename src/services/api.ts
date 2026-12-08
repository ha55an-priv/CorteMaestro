import axios from 'axios'
import type { Entity, Registro } from '../types'
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'https://cross-tampa-prison-solutions.trycloudflare.com/' })
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) 
config.headers.Authorization = `Bearer ${token}`
  return config
})
export async function listar(entidad: Entity): Promise<Registro[]> {
  const { data } = await api.get(`${entidad}.php`)
  return data[entidad]
}
export function mensaje(error: unknown) {
  return axios.isAxiosError(error) 
? error.response?.data?.message || 'No se pudo conectar con la API.' 
: 'Ocurrió un error.'
}
