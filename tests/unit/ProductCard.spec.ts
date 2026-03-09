import { describe, it, expect, beforeEach, jest } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import ProductCard from '../../app/components/Feature/ProductCard.vue'

const mockAddToCart = jest.fn()
const mockUpdateQuantity = jest.fn()
const mockCart = ref<any[]>([])

jest.mock('../../app/composables/useCart', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
    updateQuantity: mockUpdateQuantity,
    cart: mockCart
  })
}))

const UiMyButtonStub = {
  name: 'UiMyButton',
  props: ['label', 'disabled', 'color', 'size', 'fullWidth'],
  emits: ['click'],
  template: `
    <button
      :disabled="disabled"
      @click="$emit('click')"
    >
      {{ label }}
    </button>
  `
}

const createProduct = (overrides = {}) => ({
  id: 1,
  name: 'iPhone 15',
  description: 'Latest Apple smartphone',
  price: 999.99,
  stock: 5,
  ...overrides
})

const createWrapper = (props = {}) =>
  mount(ProductCard, {
    props: {
      product: createProduct(),
      icon: '📱',
      ...props
    },
    global: {
      stubs: {
        UiMyButton: UiMyButtonStub,
        Transition: {
          template: '<slot />'
        }
      }
    }
  })

describe('ProductCard.vue', () => {
  beforeEach(() => {
    mockAddToCart.mockClear()
    mockUpdateQuantity.mockClear()
    mockCart.value = []
  })

  it('renders product information correctly', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('iPhone 15')
    expect(wrapper.text()).toContain('Latest Apple smartphone')
    expect(wrapper.text()).toContain('$999.99')
    expect(wrapper.text()).toContain('📱')
  })

  it('renders default icon when no icon prop is provided', () => {
    const wrapper = mount(ProductCard, {
      props: {
        product: createProduct()
      },
      global: {
        stubs: {
          UiMyButton: UiMyButtonStub,
          Transition: {
            template: '<slot />'
          }
        }
      }
    })

    expect(wrapper.text()).toContain('📦')
  })

  it('shows "In Stock" when product stock is greater than 0', () => {
    const wrapper = createWrapper({
      product: createProduct({ stock: 3 })
    })

    expect(wrapper.text()).toContain('In Stock')
    expect(wrapper.text()).not.toContain('Out of Stock')
  })

  it('shows "Out of Stock" when product stock is 0', () => {
    const wrapper = createWrapper({
      product: createProduct({ stock: 0 })
    })

    expect(wrapper.text()).toContain('Out of Stock')
    expect(wrapper.text()).not.toContain('In Stock')
  })

  it('shows "Add to Cart" button when product is in stock and not in cart', () => {
    const wrapper = createWrapper({
      product: createProduct({ stock: 5 })
    })

    expect(wrapper.text()).toContain('Add to Cart')
    expect(wrapper.text()).not.toContain('Unavailable')
  })

  it('calls addToCart when clicking "Add to Cart"', async () => {
    const product = createProduct({ stock: 5 })
    const wrapper = createWrapper({ product })

    const addButton = wrapper.findAll('button').find(button => button.text() === 'Add to Cart')

    expect(addButton).toBeTruthy()

    await addButton!.trigger('click')

    expect(mockAddToCart).toHaveBeenCalledTimes(1)
    expect(mockAddToCart).toHaveBeenCalledWith(product, 1)
  })

  it('shows unavailable when product is out of stock', () => {
    const wrapper = createWrapper({
      product: createProduct({ stock: 0 })
    })

    expect(wrapper.text()).toContain('Unavailable')
    expect(wrapper.text()).not.toContain('Add to Cart')
  })

  it('shows quantity controls when product is already in cart', () => {
    mockCart.value = [
      {
        id: 1,
        quantity: 2
      }
    ]

    const wrapper = createWrapper({
      product: createProduct({ id: 1, stock: 5 })
    })

    expect(wrapper.text()).toContain('2')
    expect(wrapper.text()).toContain('+')
    expect(wrapper.text()).toContain('−')
    expect(wrapper.text()).not.toContain('Add to Cart')
  })

  it('calls updateQuantity with incremented value when clicking "+"', async () => {
    mockCart.value = [
      {
        id: 1,
        quantity: 2
      }
    ]

    const wrapper = createWrapper({
      product: createProduct({ id: 1, stock: 5 })
    })

    const incrementButton = wrapper.findAll('button').find(button => button.text() === '+')

    expect(incrementButton).toBeTruthy()

    await incrementButton!.trigger('click')

    expect(mockUpdateQuantity).toHaveBeenCalledTimes(1)
    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 3)
  })

  it('does not increment quantity beyond available stock', async () => {
    mockCart.value = [
      {
        id: 1,
        quantity: 5
      }
    ]

    const wrapper = createWrapper({
      product: createProduct({ id: 1, stock: 5 })
    })

    const incrementButton = wrapper.findAll('button').find(button => button.text() === '+')

    expect(incrementButton).toBeTruthy()

    await incrementButton!.trigger('click')

    expect(mockUpdateQuantity).not.toHaveBeenCalled()
  })

  it('calls updateQuantity with decremented value when clicking "−"', async () => {
    mockCart.value = [
      {
        id: 1,
        quantity: 3
      }
    ]

    const wrapper = createWrapper({
      product: createProduct({ id: 1, stock: 5 })
    })

    const decrementButton = wrapper.findAll('button').find(button => button.text() === '−')

    expect(decrementButton).toBeTruthy()

    await decrementButton!.trigger('click')

    expect(mockUpdateQuantity).toHaveBeenCalledTimes(1)
    expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 2)
  })

  it('formats the product price as currency', () => {
    const wrapper = createWrapper({
      product: createProduct({ price: 10 })
    })

    expect(wrapper.text()).toContain('$10.00')
  })

  it('applies expected container styling classes', () => {
    const wrapper = createWrapper()
    const card = wrapper.find('div.bg-white')

    expect(card.exists()).toBe(true)
    expect(card.classes()).toEqual(
      expect.arrayContaining([
        'bg-white',
        'rounded-2xl',
        'shadow-lg',
        'overflow-hidden',
        'hover:shadow-2xl',
        'transition-all',
        'duration-300',
        'hover:scale-105',
        'border',
        'border-orange-100'
      ])
    )
  })
})