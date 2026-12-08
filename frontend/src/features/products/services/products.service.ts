import { api } from '../../../conf/Api'
import type { ProductFilters, ProductsResponse } from '../types'

export async function getProducts(
  page: number,
  limit: number,
  filters: ProductFilters,
): Promise<ProductsResponse> {
  const { data } = await api.get<ProductsResponse>('/products', {
    params: { page, limit, ...filters },
  })

  return data
}
