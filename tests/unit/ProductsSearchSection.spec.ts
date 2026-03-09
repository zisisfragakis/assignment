import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import ProductsSearchSection from '../../app/components/Feature/ProductsSearchSection.vue'

const FeatureMySearchStub = {
  name: 'FeatureMySearch',
  props: ['products'],
  emits: ['search'],
  template: `
    <div data-testid="search-component">
      <button
        data-testid="search-trigger"
        @click="$emit('search', 'iphone', [{ id: 1, name: 'iPhone' }])"
      >
        Trigger Search
      </button>
    </div>
  `
}

const products = [
  { id: 1, name: 'Product 1', description: 'Desc 1', price: 10, stock: 5 },
  { id: 2, name: 'Product 2', description: 'Desc 2', price: 20, stock: 3 }
]

const createWrapper = (
  props: Partial<{
    totalCount: number
    paginatedProducts: typeof products
  }> = {}
) =>
  mount(ProductsSearchSection, {
    props: {
      totalCount: 2,
      paginatedProducts: products,
      ...props
    },
    global: {
      stubs: {
        FeatureMySearch: FeatureMySearchStub
      }
    }
  })

describe('ProductsSearchSection.vue', () => {
  it('renders the products heading', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Products')
  })

  it('renders the total products count', () => {
    const wrapper = createWrapper({ totalCount: 24 })

    expect(wrapper.text()).toContain('24 products available')
  })

  it('passes paginatedProducts to FeatureMySearch', () => {
    const wrapper = createWrapper()
    const searchComponent = wrapper.findComponent(FeatureMySearchStub)

    expect(searchComponent.exists()).toBe(true)
    expect(searchComponent.props('products')).toEqual(products)
  })

  it('re-emits the search event from FeatureMySearch', async () => {
    const wrapper = createWrapper()

    await wrapper.find('[data-testid="search-trigger"]').trigger('click')

    expect(wrapper.emitted('search')).toBeTruthy()
    expect(wrapper.emitted('search')![0]).toEqual([
      'iphone',
      [{ id: 1, name: 'iPhone' }]
    ])
  })

  it('renders the search component', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('[data-testid="search-component"]').exists()).toBe(true)
  })

  it('applies expected sticky header classes', () => {
    const wrapper = createWrapper()
    const header = wrapper.find('div.sticky')

    expect(header.exists()).toBe(true)
    expect(header.classes()).toEqual(
      expect.arrayContaining([
        'sticky',
        'top-0',
        'z-10',
        'bg-white',
        'border-b-2',
        'border-orange-200',
        'shadow-md',
        'mb-8'
      ])
    )
  })

  it('applies expected title classes', () => {
    const wrapper = createWrapper()
    const title = wrapper.find('h1')

    expect(title.exists()).toBe(true)
    expect(title.classes()).toEqual(
      expect.arrayContaining([
        'text-3xl',
        'sm:text-4xl',
        'font-bold',
        'text-transparent',
        'bg-linear-to-r',
        'from-orange-500',
        'to-red-500',
        'bg-clip-text'
      ])
    )
  })
})