import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import ProductsEmptyState from '../../app/components/Feature/ProductsEmptyState.vue'

const createWrapper = (
  props: Partial<{
    isLoading: boolean
    productCount: number
  }> = {}
) =>
  mount(ProductsEmptyState, {
    props: {
      isLoading: false,
      productCount: 0,
      ...props
    }
  })

describe('ProductsEmptyState.vue', () => {
  it('renders loading state correctly', () => {
    const wrapper = createWrapper({
      isLoading: true,
      productCount: 0
    })

    expect(wrapper.text()).toContain('Loading products...')
    expect(wrapper.text()).toContain('⏳ Please wait')
  })

  it('renders empty state correctly when there are no products', () => {
    const wrapper = createWrapper({
      isLoading: false,
      productCount: 0
    })

    expect(wrapper.text()).toContain('No Products Found')
    expect(wrapper.text()).toContain('😕 Try adjusting your search or filters')
  })

  it('renders no heading or message when products exist and it is not loading', () => {
    const wrapper = createWrapper({
      isLoading: false,
      productCount: 5
    })

    const heading = wrapper.find('h2')
    const message = wrapper.find('p')

    expect(heading.exists()).toBe(true)
    expect(message.exists()).toBe(true)
    expect(heading.text()).toBe('')
    expect(message.text()).toBe('')
  })

  it('prioritizes loading state over productCount', () => {
    const wrapper = createWrapper({
      isLoading: true,
      productCount: 10
    })

    expect(wrapper.text()).toContain('Loading products...')
    expect(wrapper.text()).toContain('⏳ Please wait')
    expect(wrapper.text()).not.toContain('No Products Found')
  })

  it('applies expected layout and typography classes', () => {
    const wrapper = createWrapper()

    const outerContainer = wrapper.find('div.flex')
    const heading = wrapper.find('h2')
    const message = wrapper.find('p')

    expect(outerContainer.classes()).toEqual(
      expect.arrayContaining([
        'flex',
        'justify-center',
        'items-center',
        'min-h-96'
      ])
    )

    expect(heading.classes()).toEqual(
      expect.arrayContaining([
        'text-2xl',
        'sm:text-3xl',
        'font-bold',
        'text-gray-800',
        'dark:text-gray-100',
        'mb-4'
      ])
    )

    expect(message.classes()).toEqual(
      expect.arrayContaining([
        'text-gray-600',
        'dark:text-gray-400'
      ])
    )
  })
})