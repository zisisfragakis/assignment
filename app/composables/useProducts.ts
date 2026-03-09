export const useProducts = () => {
  const fetchProducts = async (options?: {
    page?: number
    limit?: number
    search?: string
    category?: string
    sort?: string
  }) => {
    try {
      const params = new URLSearchParams()
      
      if (options?.page) params.append('page', options.page.toString())
      if (options?.limit) params.append('limit', options.limit.toString())
      if (options?.search) params.append('search', options.search)
      if (options?.category) params.append('category', options.category)
      if (options?.sort) params.append('sort', options.sort)

      const queryString = params.toString()
      const url = queryString ? `/api/products?${queryString}` : '/api/products'

      const response = await $fetch(url)
      return response
    } catch (error) {
      console.error('Failed to fetch products:', error)
      throw error
    }
  }

  return {
    fetchProducts
  }
}
