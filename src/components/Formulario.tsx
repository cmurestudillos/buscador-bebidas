import { useContext, useState } from 'react'
import { InputText } from 'primereact/inputtext'
import { IconField } from 'primereact/iconfield'
import { InputIcon } from 'primereact/inputicon'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { CategoriasContext } from '../context/CategoriasContext'
import { RecetasContext } from '../context/RecetasContext'
import type { Busqueda } from '../types'

const BUSQUEDA_INICIAL: Busqueda = { nombre: '', categoria: '' }

export default function Formulario() {
  const [busqueda, guardarBusqueda] = useState<Busqueda>(BUSQUEDA_INICIAL)
  const [error, setError] = useState<string | null>(null)

  const { categorias } = useContext(CategoriasContext)
  const { buscarRecetas, limpiarRecetas, cargando, recetas } = useContext(RecetasContext)

  const categoriasOpciones = categorias.map((c) => ({
    label: c.strCategory,
    value: c.strCategory,
  }))

  const hayContenido = busqueda.nombre.trim() !== '' || busqueda.categoria !== ''
  const mostrarLimpiar = hayContenido || recetas.length > 0

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!busqueda.nombre.trim() && !busqueda.categoria) {
      setError('Debes introducir al menos un ingrediente o seleccionar una categoría.')
      return
    }

    setError(null)
    buscarRecetas(busqueda)
  }

  const handleLimpiar = () => {
    guardarBusqueda(BUSQUEDA_INICIAL)
    setError(null)
    limpiarRecetas()
  }

  return (
    <div className="col-12">
      <div className="search-card">
        <form onSubmit={handleSubmit} noValidate>
          <legend>Busca por ingrediente o categoría</legend>
          <div className="row g-4 align-items-end">

            <div className="col-md-4">
              <label className="search-label">Ingrediente</label>
              <IconField iconPosition="left" className="w-100">
                <InputIcon className="pi pi-search" />
                <InputText
                  value={busqueda.nombre}
                  onChange={(e) => {
                    guardarBusqueda({ ...busqueda, nombre: e.target.value })
                    if (error) setError(null)
                  }}
                  placeholder="Ej: Vodka, Gin, Rum..."
                  className={`w-100${error ? ' p-invalid' : ''}`}
                />
              </IconField>
            </div>

            <div className="col-md-4">
              <label className="search-label">Categoría</label>
              <Dropdown
                value={busqueda.categoria}
                options={categoriasOpciones}
                onChange={(e: { value: string }) => {
                  guardarBusqueda({ ...busqueda, categoria: e.value })
                  if (error) setError(null)
                }}
                placeholder="— Selecciona categoría —"
                filter
                filterPlaceholder="Buscar categoría..."
                emptyFilterMessage="Sin resultados"
                className={`w-100${error ? ' p-invalid' : ''}`}
              />
            </div>

            {/* Botones siempre en col-md-4 — flex para que estén alineados */}
            <div className="col-md-4">
              <div className="search-btns">
                <Button
                  type="submit"
                  label={cargando ? 'Buscando...' : 'Buscar'}
                  icon={cargando ? 'pi pi-spin pi-spinner' : 'pi pi-filter'}
                  className="btn-gradient"
                  disabled={cargando}
                />
                {mostrarLimpiar && (
                  <Button
                    type="button"
                    label="Limpiar"
                    icon="pi pi-times"
                    className="btn-limpiar"
                    onClick={handleLimpiar}
                    disabled={cargando}
                  />
                )}
              </div>
            </div>

          </div>

          {error && (
            <div className="form-error-msg mt-4">
              <i className="pi pi-exclamation-triangle me-2" />
              {error}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
