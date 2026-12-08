import { useEffect, useState, type FormEvent } from 'react'
import { Spinner } from './components/atoms/Spinner'
import { Pagination } from './components/molecules/Pagination'
import { Carousel } from './components/organisms/Carousel'
import { Footer } from './components/organisms/Footer'
import { Header } from './components/organisms/Header'
import { ProductContainer } from './features/products/components/ProductContainer'
import { getProducts } from './features/products/services/products.service'
import type { ProductFilters, ProductsResponse } from './features/products/types'
import { getOffers } from "./features/offers/services/offers.service"
import { OfferSection } from "./features/offers/components/OfferSection"
import type { Offer } from "./features/offers/types"

const pageSize = 10

function App() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<ProductsResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [filters, setFilters] = useState<ProductFilters>({ search: '' })
  const [searchText, setSearchText] = useState('')
  const [minPriceText, setMinPriceText] = useState('')
  const [maxPriceText, setMaxPriceText] = useState('')
  const [filterError, setFilterError] = useState('')
  const [offers, setOffers] = useState<Offer[] | null>(null)
  const [offersLoading, setOffersLoading] = useState(true)
  const [offersError, setOffersError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadProducts() {
      try {
        const data = await getProducts(page, pageSize, filters)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    return () => {
      ignoreResult = true
    }
  }, [page, filters])

  // Carga cupones de forma independiente para no bloquear el catálogo si falla la API.
  useEffect(() => {
    let ignoreResult = false

    async function loadOffers() {
      try {
        const data = await getOffers()
        if (!ignoreResult) setOffers(data)
      } catch {
        if (!ignoreResult) setOffersError(true)
      } finally {
        if (!ignoreResult) setOffersLoading(false)
      }
    }

    void loadOffers()
    return () => {
      ignoreResult = true
    }
  }, [])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const minPrice = minPriceText === '' ? undefined : Number(minPriceText)
    const maxPrice = maxPriceText === '' ? undefined : Number(maxPriceText)

    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
      setFilterError('El precio mínimo no puede ser mayor que el máximo.')
      return
    }

    setFilterError('')
    setIsLoading(true)
    setHasError(false)
    setFilters({
      search: searchText.trim(),
      ...(minPrice !== undefined ? { minPrice } : {}),
      ...(maxPrice !== undefined ? { maxPrice } : {}),
    })
    setPage(1)
  }

  const totalPages = response ? Math.ceil(response.count / response.limit) : 0
  const slides = response?.data.flatMap(({ id, name, imageUrl }) => (
    imageUrl?.trim() ? [{ id, title: name, imageUrl }] : []
  )) ?? []

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <>
            <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>

            <form onSubmit={applyFilters} className="mb-8 grid gap-4 rounded-xl border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex flex-col gap-1 text-sm font-medium">
                Buscar productos
                <input
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="Nombre o descripción"
                  maxLength={100}
                  className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium">
                Precio mínimo
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={minPriceText}
                  onChange={(event) => setMinPriceText(event.target.value)}
                  className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium">
                Precio máximo
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={maxPriceText}
                  onChange={(event) => setMaxPriceText(event.target.value)}
                  className="rounded-lg border border-stone-300 px-3 py-2 font-normal"
                />
              </label>
              <div className="flex items-end">
                <button type="submit" className="w-full rounded-lg bg-teal-900 px-4 py-2 font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">
                  Buscar
                </button>
              </div>
              {filterError && <p role="alert" className="text-sm text-red-700 sm:col-span-2 lg:col-span-4">{filterError}</p>}
            </form>

            {isLoading && <Spinner label="Cargando productos…" />}
            {!isLoading && hasError && (
              <p role="alert" className="text-red-700">No se pudieron cargar los productos.</p>
            )}
            {!isLoading && !hasError && response && (
              response.data.length > 0
                ? (
                  <>
                    <Carousel slides={slides} onSelect={(id) => document.getElementById(`product-${id}`)?.focus()} />
                    <ProductContainer products={response.data} />
                  </>
                )
                : <p role="status">No hay productos para mostrar.</p>
            )}

            <Pagination
              page={page}
              totalPages={totalPages}
              isLoading={isLoading}
              onPageChange={changePage}
            />
            <OfferSection offers={offers} isLoading={offersLoading} hasError={offersError} />
        </>
      </main>
      <Footer />
    </div>
  )
}

export default App
