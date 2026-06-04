import { createContext, useState, useEffect } from 'react'
import axios from 'axios'
import type { Categoria, CategoriasContextValue } from '../types'

export const CategoriasContext = createContext<CategoriasContextValue>({
  categorias: [],
})

const CategoriasProvider = ({ children }: { children: React.ReactNode }) => {
  const [categorias, guardarCategorias] = useState<Categoria[]>([])

  useEffect(() => {
    const obtenerCategorias = async () => {
      try {
        const url = 'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'
        const { data } = await axios.get<{ drinks: Categoria[] }>(url)
        guardarCategorias(data.drinks)
      } catch (error) {
        console.error('Error al obtener categorías:', error)
      }
    }
    obtenerCategorias()
  }, [])

  return (
    <CategoriasContext.Provider value={{ categorias }}>
      {children}
    </CategoriasContext.Provider>
  )
}

export default CategoriasProvider
