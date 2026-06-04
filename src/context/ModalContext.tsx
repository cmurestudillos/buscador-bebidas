import { createContext, useState, useEffect } from 'react'
import axios from 'axios'
import type { RecetaDetalle, ModalContextValue } from '../types'

export const ModalContext = createContext<ModalContextValue>({
  informacion: {},
  cargandoModal: false,
  guardarIdReceta: () => {},
  guardarReceta: () => {},
})

const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [idreceta, guardarIdReceta] = useState<string | null>(null)
  const [informacion, guardarReceta] = useState<RecetaDetalle | Record<string, never>>({})
  const [cargandoModal, setCargandoModal] = useState(false)

  useEffect(() => {
    if (!idreceta) return

    const obtenerReceta = async () => {
      setCargandoModal(true)
      try {
        const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${idreceta}`
        const { data } = await axios.get<{ drinks: RecetaDetalle[] }>(url)
        guardarReceta(data.drinks[0])
      } catch (error) {
        console.error('Error al obtener receta:', error)
      } finally {
        setCargandoModal(false)
      }
    }

    obtenerReceta()
  }, [idreceta])

  return (
    <ModalContext.Provider value={{ informacion, cargandoModal, guardarIdReceta, guardarReceta }}>
      {children}
    </ModalContext.Provider>
  )
}

export default ModalProvider
