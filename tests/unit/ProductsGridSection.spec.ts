import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import ProductsGridSection from '../../app/components/Feature/ProductsGridSection.vue'

const FeatureProductCardStub = {
  name: 'FeatureProductCard',
  props: ['product'],
  template: `
    <div data-testid="product-card">
      {{ product.name }}
    </div>
  `
}

const FeatureMyPaginationStub = {
  name: 'FeatureMyPagination',
  props: ['currentPage', 'totalPages', 'itemsPerPage'],
  emits: ['change-page', 'change-items-per-page'],
  template: `
    <div data-testid="pagination">
      <button data-testid="change-page" @click="$emit('change-page', 3)">
        Change Page
      </button>
      <button data-testid="change-items-per-page" @click="$emit('change-items-per-page', 15)">
        Change Items
      </button>
    </div>
  `
}

const UiMyButtonStub = {
  name: 'UiMyButton',
  props: ['label', 'color', 'size', 'fullWidth'],
  template: `
    <button data-testid="cart-button">
      {{ label }}
    </button>
  `
}

const products = [
  { id: 1, name: 'Product 1' },
  { id: 2, name: 'Product 2' },
  { id: 3, name: 'Product 3' }
]

const createWrapper = (
  props: Partial<{
    paginatedProducts: any[]
    currentPage: number
    totalPages: number
    itemsPerPage: number
  }> = {}
) =>
  mount(ProductsGridSection, {
    props: {
      paginatedProducts: products,
      currentPage: 2,
      totalPages: 5,
      itemsPerPage: 10,
      ...props
    },
    global: {
      stubs: {
        FeatureProductCard: FeatureProductCardStub,
        FeatureMyPagination: FeatureMyPaginationStub,
        UiMyButton: UiMyButtonStub,
        NuxtLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>'
        }
      }
    }
  })

describe('ProductsGridSection.vue', () => {
  it('renders the correct number of product cards', () => {
    const wrapper = createWrapper()

    const cards = wrapper.findAll('[data-testid="product-card"]')

    expect(cards).toHaveLength(products.length)
  })

  it('renders product card content', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Product 1')
    expect(wrapper.text()).toContain('Product 2')
    expect(wrapper.text()).toContain('Product 3')
  })

  it('passes the correct props to pagination component', () => {
    const wrapper = createWrapper({
      currentPage: 3,
      totalPages: 8,
      itemsPerPage: 15
    })

    const pagination = wrapper.findComponent(FeatureMyPaginationStub)

    expect(pagination.exists()).toBe(true)
    expect(pagination.props('currentPage')).toBe(3)
    expect(pagination.props('totalPages')).toBe(8)
    expect(pagination.props('itemsPerPage')).toBe(15)
  })

  it('re-emits change-page from pagination component', async () => {
    const wrapper = createWrapper()

    await wrapper.find('[data-testid="change-page"]').trigger('click')

    expect(wrapper.emitted('change-page')).toBeTruthy()
    expect(wrapper.emitted('change-page')![0]).toEqual([3])
  })

  it('re-emits change-items-per-page from pagination component', async () => {
    const wrapper = createWrapper()

    await wrapper.find('[data-testid="change-items-per-page"]').trigger('click')

    expect(wrapper.emitted('change-items-per-page')).toBeTruthy()
    expect(wrapper.emitted('change-items-per-page')![0]).toEqual([15])
  })

  it('renders a cart link pointing to /cart', () => {
    const wrapper = createWrapper()

    const cartLink = wrapper.find('a[href="/cart"]')

    expect(cartLink.exists()).toBe(true)
  })

  it('renders the cart button with correct label', () => {
    const wrapper = createWrapper()

    const cartButton = wrapper.find('[data-testid="cart-button"]')

    expect(cartButton.exists()).toBe(true)
    expect(cartButton.text()).toBe('🛒 Go to Cart')
  })

  it('renders an empty grid when there are no products', () => {
    const wrapper = createWrapper({
      paginatedProducts: []
    })

    const cards = wrapper.findAll('[data-testid="product-card"]')

    expect(cards).toHaveLength(0)
  })

  it('applies expected layout classes', () => {
    const wrapper = createWrapper()

    const outerContainer = wrapper.find('div.container')
    const grid = wrapper.find('div.grid')

    expect(outerContainer.exists()).toBe(true)
    expect(outerContainer.classes()).toEqual(
      expect.arrayContaining([
        'container',
        'mx-auto',
        'px-4',
        'mb-12'
      ])
    )

    expect(grid.exists()).toBe(true)
    expect(grid.classes()).toEqual(
      expect.arrayContaining([
        'grid',
        'grid-cols-1',
        'sm:grid-cols-3',
        'lg:grid-cols-4',
        'gap-6',
        'mb-12'
      ])
    )
  })
})