import { api } from "../../../conf/Api"
import type { Offer } from "../types"

// Usa la instancia de Axios compartida para consultar las ofertas disponibles.
export async function getOffers(): Promise<Offer[]> {
  const { data } = await api.get<Offer[]>("/offers")
  return data
}
