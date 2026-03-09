export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  category: string
  createdAt: string
}

let products: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'High-performance laptop for developers',
    price: 1299.99,
    stock: 15,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse',
    price: 29.99,
    stock: 50,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    name: 'USB-C Cable',
    description: '2m USB-C charging cable',
    price: 9.99,
    stock: 100,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    name: 'Noise-Cancelling Headphones',
    description: 'Over-ear headphones with active noise cancellation',
    price: 199.99,
    stock: 20,
    category: 'Audio',
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    name: '4K Webcam',
    description: 'Professional 4K streaming webcam',
    price: 149.99,
    stock: 12,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    description: 'RGB Mechanical Gaming Keyboard',
    price: 89.99,
    stock: 30,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 7,
    name: 'Portable SSD',
    description: '1TB Portable SSD 1000MB/s',
    price: 129.99,
    stock: 25,
    category: 'Storage',
    createdAt: new Date().toISOString()
  },
  {
    id: 8,
    name: 'USB Hub',
    description: '7-port USB 3.0 Hub',
    price: 39.99,
    stock: 45,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 9,
    name: 'Monitor 27 inch',
    description: '27\" 4K IPS Monitor 144Hz',
    price: 349.99,
    stock: 8,
    category: 'Displays',
    createdAt: new Date().toISOString()
  },
  {
    id: 10,
    name: 'Laptop Stand',
    description: 'Adjustable laptop stand for desk',
    price: 49.99,
    stock: 60,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 11,
    name: 'Wireless Charger',
    description: '15W Wireless Charging Pad',
    price: 24.99,
    stock: 70,
    category: 'Chargers',
    createdAt: new Date().toISOString()
  },
  {
    id: 12,
    name: 'Phone Stand',
    description: 'Adjustable phone holder mount',
    price: 14.99,
    stock: 85,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 13,
    name: 'HDMI 2.1 Cable',
    description: '2m HDMI 2.1 cable for 4K@120Hz',
    price: 19.99,
    stock: 55,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 14,
    name: 'Desktop Microphone',
    description: 'Studio-quality USB microphone',
    price: 99.99,
    stock: 18,
    category: 'Audio',
    createdAt: new Date().toISOString()
  },
  {
    id: 15,
    name: 'Power Bank',
    description: '20000mAh Fast Charging Power Bank',
    price: 34.99,
    stock: 40,
    category: 'Chargers',
    createdAt: new Date().toISOString()
  },
  {
    id: 16,
    name: 'USB-A to USB-C Adapter',
    description: 'Universal converter adapter',
    price: 8.99,
    stock: 120,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 17,
    name: 'LED Desk Lamp',
    description: 'Adjustable LED desk lamp with USB charging',
    price: 44.99,
    stock: 35,
    category: 'Lighting',
    createdAt: new Date().toISOString()
  },
  {
    id: 18,
    name: 'Graphics Tablet',
    description: '10x6 inch graphics tablet for design',
    price: 79.99,
    stock: 22,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 19,
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof Bluetooth speaker',
    price: 59.99,
    stock: 28,
    category: 'Audio',
    createdAt: new Date().toISOString()
  },
  {
    id: 20,
    name: 'Desk Organizer',
    description: 'Multi-slot desk organizer with charging ports',
    price: 37.99,
    stock: 50,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 21,
    name: 'Portable Projector',
    description: '1080P Portable DLP Projector with WiFi',
    price: 249.99,
    stock: 10,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 22,
    name: 'USB-C Hub Docking',
    description: '11-in-1 USB-C docking station for laptop',
    price: 89.99,
    stock: 25,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 23,
    name: 'G.Skill DDR4 RAM',
    description: '16GB DDR4 3200MHz RAM Kit (2x8GB)',
    price: 649.99,
    stock: 18,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 24,
    name: 'NVMe M.2 SSD 1TB',
    description: 'Samsung 990 Pro NVMe SSD 1TB PCIe 4.0',
    price: 99.99,
    stock: 32,
    category: 'Storage',
    createdAt: new Date().toISOString()
  },
  {
    id: 25,
    name: 'WiFi 6 Router',
    description: 'ASUS AX6000 WiFi 6 Router with OFDMA',
    price: 159.99,
    stock: 14,
    category: 'Electronics',
    createdAt: new Date().toISOString()
  },
  {
    id: 26,
    name: 'Network Switch 8-Port',
    description: '8-Port Gigabit Ethernet Network Switch',
    price: 44.99,
    stock: 38,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 27,
    name: 'Display Port Cable 1.4',
    description: '2m DisplayPort 1.4 HBR3 Cable 8K60Hz',
    price: 15.99,
    stock: 65,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 28,
    name: 'Thunderbolt 3 Cable',
    description: '2m Thunderbolt 3 Active Optical Cable',
    price: 49.99,
    stock: 22,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 29,
    name: 'External HDD 4TB',
    description: '4TB WD Elements External Hard Drive',
    price: 89.99,
    stock: 28,
    category: 'Storage',
    createdAt: new Date().toISOString()
  },
  {
    id: 30,
    name: 'Dual Monitor Stand',
    description: 'Adjustable dual monitor arm mount',
    price: 79.99,
    stock: 20,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 31,
    name: 'Mechanical Switches Set',
    description: 'Cherry MX RGB Mechanical Switches (110 count)',
    price: 34.99,
    stock: 42,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 32,
    name: 'Studio Monitor Speaker',
    description: '6.5 inch Active Studio Monitor Speaker Pair',
    price: 249.99,
    stock: 9,
    category: 'Audio',
    createdAt: new Date().toISOString()
  },
  {
    id: 33,
    name: 'Microphone Pop Filter',
    description: 'Professional microphone pop filter with stand',
    price: 19.99,
    stock: 55,
    category: 'Audio',
    createdAt: new Date().toISOString()
  },
  {
    id: 34,
    name: 'USB 3.2 Cable Type-C',
    description: '3m USB 3.2 Gen 2 Type-C Cable 20Gbps',
    price: 12.99,
    stock: 78,
    category: 'Cables',
    createdAt: new Date().toISOString()
  },
  {
    id: 35,
    name: 'RGB Lighting Strip',
    description: '5m WiFi Smart RGB LED Strip Lights',
    price: 39.99,
    stock: 48,
    category: 'Lighting',
    createdAt: new Date().toISOString()
  },
  {
    id: 36,
    name: 'Webcam Ring Light',
    description: '10 inch Selfie Ring Light with Stand',
    price: 34.99,
    stock: 36,
    category: 'Lighting',
    createdAt: new Date().toISOString()
  },
  {
    id: 37,
    name: 'Thermal Paste',
    description: 'Arctic MX-6 5g Thermal Paste',
    price: 7.99,
    stock: 95,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 38,
    name: 'Cable Management Kit',
    description: 'Neoprene Cable Management Organizer Kit',
    price: 16.99,
    stock: 62,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  },
  {
    id: 39,
    name: 'USB-C Fast Charger 100W',
    description: 'Anker 100W USB-C GaN Fast Charger',
    price: 44.99,
    stock: 33,
    category: 'Chargers',
    createdAt: new Date().toISOString()
  },
  {
    id: 40,
    name: 'Laptop Cooling Pad',
    description: 'Active laptop cooling pad with 4 fans',
    price: 54.99,
    stock: 29,
    category: 'Accessories',
    createdAt: new Date().toISOString()
  }
]

export function getProducts() {
  return products
}

export function getProductsPaginated(options?: {
  page?: number
  limit?: number
  search?: string
  category?: string
  sort?: string
}) {
  const page = Math.max(options?.page || 1, 1)
  const limit = Math.max(options?.limit || 10, 1)
  const search = (options?.search || '').toLowerCase().trim()
  const category = (options?.category || '').toLowerCase().trim()
  const sort = (options?.sort || '').trim()

  // Apply filters
  let filtered = products.filter(product => {
    const matchesSearch = !search || product.name.toLowerCase().includes(search)
    const matchesCategory = !category || product.category.toLowerCase() === category
    return matchesSearch && matchesCategory
  })

  // Apply sorting
  if (sort) {
    switch (sort) {
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'category-asc':
        filtered.sort((a, b) => a.category.localeCompare(b.category))
        break
      case 'category-desc':
        filtered.sort((a, b) => b.category.localeCompare(a.category))
        break
    }
  }

  // Calculate pagination
  const totalCount = filtered.length
  const totalPages = Math.ceil(totalCount / limit)
  const skip = (page - 1) * limit
  const paginatedItems = filtered.slice(skip, skip + limit)

  return {
    items: paginatedItems,
    pagination: {
      currentPage: page,
      limit: limit,
      totalCount: totalCount,
      totalPages: totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    },
    filters: {
      search: search || null,
      category: category || null
    }
  }
}

export function getProductById(id: number) {
  return products.find(p => p.id === id)
}

export function createProduct(data: Omit<Product, 'id' | 'createdAt'>) {
  const newProduct: Product = {
    id: Math.max(...products.map(p => p.id), 0) + 1,
    ...data,
    createdAt: new Date().toISOString()
  }
  products.push(newProduct)
  return newProduct
}

export function updateProduct(id: number, data: Partial<Omit<Product, 'id' | 'createdAt'>>) {
  const product = products.find(p => p.id === id)
  if (!product) return null
  Object.assign(product, data)
  return product
}

export function deleteProduct(id: number) {
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return false
  products.splice(index, 1)
  return true
}
