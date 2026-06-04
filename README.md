# 🍹 Buscador de Bebidas

Aplicación SPA para buscar cócteles y bebidas por ingrediente o categoría. Consume la API pública [TheCocktailDB](https://www.thecocktaildb.com) para listar categorías, filtrar recetas y mostrar el detalle completo (ingredientes, instrucciones e imagen) en un modal.

**Demo en producción:** https://buscador-de-bebidas.vercel.app

---

## Stack

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18.3.1 | UI framework |
| TypeScript | 6.0.3 | Tipado estático (strict mode) |
| Vite | 6.4.3 | Build tool y dev server |
| PrimeReact | 10.9.8 | Componentes UI (InputText, Dropdown, Button, Dialog, Skeleton) |
| Bootstrap | 5.3.8 | Layout grid y utilidades |
| Axios | 1.7.9 | Cliente HTTP |
| SweetAlert2 | 11.26.25 | Alertas de sin resultados y errores de API |
| ESLint | 9.x | Linting (flat config + typescript-eslint) |
| Prettier | 3.x | Formateo |
| pnpm | 11.5.1 | Gestor de paquetes |

---

## Instalación

```bash
pnpm install
```

## Scripts

| Comando | Descripción |
|---|---|
| `pnpm dev` | Servidor de desarrollo en http://localhost:3000 |
| `pnpm build` | Build de producción en `/dist` |
| `pnpm preview` | Previsualizar el build local |
| `pnpm lint` | Verificar errores ESLint |
| `pnpm lint:fix` | Corregir errores automáticamente |
| `pnpm type-check` | Verificación TypeScript sin compilar |
| `pnpm format` | Formatear con Prettier |

---

## Estructura

```
src/
├── main.tsx                    # Entry point — createRoot + PrimeReactProvider
├── App.tsx                     # Raíz — anida los tres providers de contexto
├── types.ts                    # Interfaces: Categoria, RecetaResumen, RecetaDetalle, Busqueda
├── index.css                   # Tema dark luxury bar (Playfair Display + Poppins + gold)
├── vite-env.d.ts
├── components/
│   ├── Header.tsx              # Hero con gradient y tipografía serif
│   ├── Formulario.tsx          # Búsqueda con validación y botón limpiar
│   ├── ListaRecetas.tsx        # Grid de resultados + skeletons + empty state
│   └── Receta.tsx              # Card + Dialog con detalle completo
└── context/
    ├── CategoriasContext.tsx   # Carga categorías al iniciar
    ├── RecetasContext.tsx      # Estado de búsqueda + SweetAlert2
    └── ModalContext.tsx        # Receta seleccionada y estado de carga
```

---

## API

Usa el plan gratuito v1 de [TheCocktailDB](https://www.thecocktaildb.com/api.php). No requiere API key ni variables de entorno.

| Endpoint | Uso |
|---|---|
| `/list.php?c=list` | Lista de categorías |
| `/filter.php?i={ingrediente}&c={categoria}` | Búsqueda de recetas |
| `/lookup.php?i={id}` | Detalle de una receta |

---

## Deploy

Desplegado en **Vercel** con detección automática de Vite.

- Build command: `vite build`
- Output directory: `dist`
- Install command: `pnpm install`

El archivo `vercel.json` configura el rewrite SPA para que las rutas directas no devuelvan 404:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
