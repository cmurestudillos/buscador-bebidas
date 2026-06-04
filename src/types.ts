// ─── TheCocktailDB API types ─────────────────────────────────

export interface Categoria {
  strCategory: string
}

export interface RecetaResumen {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
}

export interface RecetaDetalle {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
  strInstructions: string
  strIngredient1?: string
  strIngredient2?: string
  strIngredient3?: string
  strIngredient4?: string
  strIngredient5?: string
  strIngredient6?: string
  strIngredient7?: string
  strIngredient8?: string
  strIngredient9?: string
  strIngredient10?: string
  strIngredient11?: string
  strIngredient12?: string
  strIngredient13?: string
  strIngredient14?: string
  strIngredient15?: string
  strMeasure1?: string
  strMeasure2?: string
  strMeasure3?: string
  strMeasure4?: string
  strMeasure5?: string
  strMeasure6?: string
  strMeasure7?: string
  strMeasure8?: string
  strMeasure9?: string
  strMeasure10?: string
  strMeasure11?: string
  strMeasure12?: string
  strMeasure13?: string
  strMeasure14?: string
  strMeasure15?: string
  [key: string]: string | undefined
}

// ─── App state types ─────────────────────────────────────────

export interface Busqueda {
  nombre: string
  categoria: string
}

// ─── Context value types ─────────────────────────────────────

export interface CategoriasContextValue {
  categorias: Categoria[]
}

export interface RecetasContextValue {
  recetas: RecetaResumen[]
  cargando: boolean
  buscarRecetas: (busqueda: Busqueda) => void
  limpiarRecetas: () => void
}

export interface ModalContextValue {
  informacion: RecetaDetalle | Record<string, never>
  cargandoModal: boolean
  guardarIdReceta: (id: string | null) => void
  guardarReceta: (receta: RecetaDetalle | Record<string, never>) => void
}
