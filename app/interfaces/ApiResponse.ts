export interface PaginationMetadata {
  currentPage: number
  limit: number
  totalCount: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface Filters {
  search: string | null
  category: string | null
}

export interface ApiProductsResponse {
  items: any[]
  pagination: PaginationMetadata
  filters: Filters
}
