import { useContext } from 'react'
import { Skeleton } from 'primereact/skeleton'
import Receta from './Receta'
import { RecetasContext } from '../context/RecetasContext'

const SkeletonCard = () => (
  <div className="col-md-4 col-sm-6 mb-4">
    <div className="skeleton-card">
      <Skeleton height="220px" borderRadius="0" />
      <div className="p-3">
        <Skeleton height="1.2rem" className="mb-2" />
        <Skeleton height="1rem" width="70%" className="mb-3" />
        <Skeleton height="2.6rem" borderRadius="6px" />
      </div>
    </div>
  </div>
)

const ListaRecetas = () => {
  const { recetas, cargando } = useContext(RecetasContext)

  if (cargando) {
    return (
      <section className="resultados-section">
        <div className="container">
          <div className="row">
            {Array.from({ length: 6 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (recetas.length === 0) {
    return (
      <section className="resultados-section">
        <div className="container">
          <div className="empty-state">
            <span className="empty-state-icon">🍸</span>
            <h3>Busca tu bebida favorita</h3>
            <p>Introduce un ingrediente o selecciona una categoría y haz clic en Buscar bebida.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="resultados-section">
      <div className="container">
        <h2 className="resultados-title">
          Resultados
          <span className="resultados-count">{recetas.length}</span>
        </h2>
        <div className="row g-4">
          {recetas.map((receta) => (
            <div key={receta.idDrink} className="col-md-4 col-sm-6">
              <Receta receta={receta} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ListaRecetas
