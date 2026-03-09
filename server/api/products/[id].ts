import { getProductById, updateProduct, deleteProduct } from "../../utils/mockData"

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, 'id') || '0')
  const method = getMethod(event)

  if (method === 'GET') {
    const product = getProductById(id)
    if (!product) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Product not found'
      })
    }
    return product
  }

  if (method === 'PUT') {
    const body = await readBody(event)
    const product = updateProduct(id, body)
    
    if (!product) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Product not found'
      })
    }
    return product
  }

  if (method === 'DELETE') {
    const deleted = deleteProduct(id)
    if (!deleted) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Product not found'
      })
    }
    return { success: true, message: 'Product deleted' }
  }

  throw createError({
    statusCode: 405,
    statusMessage: 'Method not allowed'
  })
})
