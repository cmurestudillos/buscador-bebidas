import { useContext, useState } from 'react'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { ProgressSpinner } from 'primereact/progressspinner'
import { ModalContext } from '../context/ModalContext'
import type { RecetaResumen, RecetaDetalle } from '../types'

interface RecetaProps {
  receta: RecetaResumen
}

const Receta = ({ receta }: RecetaProps) => {
  const [open, setOpen] = useState(false)

  const { informacion, cargandoModal, guardarIdReceta, guardarReceta } =
    useContext(ModalContext)

  const handleOpen = () => {
    guardarIdReceta(receta.idDrink)
    setOpen(true)
  }

  const handleClose = () => {
    guardarIdReceta(null)
    guardarReceta({})
    setOpen(false)
  }

  const mostrarIngredientes = (info: RecetaDetalle | Record<string, never>) => {
    const items: React.ReactNode[] = []
    for (let i = 1; i <= 15; i++) {
      const ingrediente = info[`strIngredient${i}`]
      const medida = info[`strMeasure${i}`]
      if (ingrediente) {
        items.push(
          <li key={i} className="ingrediente-item">
            <span className="ingrediente-dot" />
            <span>
              <strong>{ingrediente}</strong>
              {medida ? ` — ${String(medida).trim()}` : ''}
            </span>
          </li>
        )
      }
    }
    return items
  }

  const dialogHeader = (
    <div className="d-flex align-items-center gap-2">
      <i className="pi pi-book" style={{ fontSize: '1rem' }} />
      <span>{'strDrink' in informacion ? informacion.strDrink : receta.strDrink}</span>
    </div>
  )

  return (
    <>
      <div className="receta-card">
        <div className="receta-card-img-wrapper">
          <img src={receta.strDrinkThumb} alt={receta.strDrink} />
          <div className="receta-card-overlay" />
        </div>
        <div className="receta-card-body">
          <h3 className="receta-card-title">{receta.strDrink}</h3>
          <Button
            label="Ver receta"
            icon="pi pi-arrow-right"
            iconPos="right"
            onClick={handleOpen}
            className="btn-receta"
          />
        </div>
      </div>

      <Dialog
        visible={open}
        onHide={handleClose}
        header={dialogHeader}
        className="receta-dialog"
        style={{ width: '600px' }}
        breakpoints={{ '960px': '80vw', '640px': '95vw' }}
        dismissableMask
        footer={null}
      >
        {cargandoModal || !('strDrink' in informacion) ? (
          <div className="dialog-loading">
            <ProgressSpinner style={{ width: '48px', height: '48px' }} />
            <p className="mb-0">Cargando receta...</p>
          </div>
        ) : (
          <>
            <img
              src={informacion.strDrinkThumb}
              alt={informacion.strDrink}
              className="dialog-img"
            />
            <div className="dialog-body">
              <h4 className="dialog-section-title">
                <i className="pi pi-list" />
                Instrucciones
              </h4>
              <p className="dialog-instructions">{informacion.strInstructions}</p>

              <h4 className="dialog-section-title">
                <i className="pi pi-check-circle" />
                Ingredientes y cantidades
              </h4>
              <ul className="ingredientes-grid">{mostrarIngredientes(informacion)}</ul>
            </div>
          </>
        )}
      </Dialog>
    </>
  )
}

export default Receta
