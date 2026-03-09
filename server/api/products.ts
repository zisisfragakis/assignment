import { getProducts, getProductsPaginated, createProduct } from '../utils/mockData'

export default defineEventHandler(async (event) => {
  const method = getMethod(event)

  if (method === 'GET') {
    // Get query parameters for pagination and filtering
    const query = getQuery(event)
    const page = query.page ? parseInt(query.page as string) : 1
    const limit = query.limit ? parseInt(query.limit as string) : 10
    const search = query.search as string | undefined
    const category = query.category as string | undefined
    const sort = query.sort as string | undefined

    return getProductsPaginated({
      page,
      limit,
      search,
      category,
      sort
    })
  }

  if (method === 'POST') {
    const body = await readBody(event)
    
    if (!body.name || !body.price) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Name and price are required'
      })
    }

    return createProduct(body)
  }

  throw createError({
    statusCode: 405,
    statusMessage: 'Method not allowed'
  })
})
