import { createContext, useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import type { RecetaResumen, RecetasContextValue, Busqueda } from '../types'

export const RecetasContext = createContext<RecetasContextValue>({
  recetas: [],
  cargando: false,
  buscarRecetas: () => {},
  limpiarRecetas: () => {},
})

interface BusquedaConTimestamp extends Busqueda {
  _ts: number
}

const RecetasProvider = ({ children }: { children: React.ReactNode }) => {
  const [recetas, guardarRecetas] = useState<RecetaResumen[]>([])
  const [cargando, setCargando] = useState(false)
  const [params, setParams] = useState<BusquedaConTimestamp | null>(null)

  const buscarRecetas = (busqueda: Busqueda) =>
    setParams({ ...busqueda, _ts: Date.now() })

  const limpiarRecetas = () => {
    guardarRecetas([])
    setParams(null)
  }

  useEffect(() => {
    if (!params) return

    const { nombre, categoria } = params

    const obtenerRecetas = async () => {
      setCargando(true)
      try {
        const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${nombre}&c=${categoria}`
        const { data } = await axios.get<{ drinks: RecetaResumen[] | null }>(url)

        if (!data.drinks) {
          guardarRecetas([])
          Swal.fire({
            icon: 'info',
            title: 'Sin resultados',
            text: 'No encontramos bebidas con esos criterios. Prueba con otro ingrediente o categoría.',
            confirmButtonColor: '#d53369',
            background: '#fff',
            color: '#2d2d2d',
          })
        } else {
          guardarRecetas(data.drinks)
        }
      } catch (error) {
        console.error('Error al obtener recetas:', error)
        guardarRecetas([])
        Swal.fire({
          icon: 'error',
          title: 'Error de conexión',
          text: 'No pudimos conectar con la API. Verifica tu conexión e inténtalo de nuevo.',
          confirmButtonColor: '#d53369',
        })
      } finally {
        setCargando(false)
      }
    }

    obtenerRecetas()
  }, [params])

  return (
    <RecetasContext.Provider value={{ recetas, cargando, buscarRecetas, limpiarRecetas }}>
      {children}
    </RecetasContext.Provider>
  )
}

export default RecetasProvider
