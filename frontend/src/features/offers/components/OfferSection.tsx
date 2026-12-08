import type { Offer } from "../types"

interface OfferSectionProps {
  offers: Offer[] | null
  isLoading: boolean
  hasError: boolean
}

export function OfferSection({ offers, isLoading, hasError }: OfferSectionProps) {
  return (
    <section aria-labelledby="offers-title" className="mt-10">
      <h2 id="offers-title" className="mb-4 text-2xl font-bold tracking-tight">
        Cupones disponibles
      </h2>
      {isLoading && <p role="status">Cargando cupones…</p>}
      {/* El error y el estado vacío se muestran aquí sin ocultar el catálogo. */}
      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">No se pudieron cargar los cupones.</p>
      )}
      {!isLoading && !hasError && offers?.length === 0 && (
        <p role="status">No hay cupones disponibles</p>
      )}
      {!isLoading && !hasError && offers && offers.length > 0 && (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <li key={offer.id} className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="font-semibold">{offer.name}</h3>
              <p className="mt-2">Código: <span className="font-mono font-semibold">{offer.code}</span></p>
              <p>Descuento: {offer.discountPercentage}%</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
