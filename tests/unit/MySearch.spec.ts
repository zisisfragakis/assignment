import { describe, it, expect, jest, beforeEach } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MySearch from '../../app/components/Feature/MySearch.vue'

const products = [
  { id: 1, name: 'Apple iPhone' },
  { id: 2, name: 'Samsung Galaxy' },
  { id: 3, name: 'Google Pixel' }
]

const createWrapper = (customProducts = products) =>
  mount(MySearch, {
    props: {
      products: customProducts
    }
  })

describe('MySearch.vue', () => {

  beforeEach(() => {
    jest.useFakeTimers()
  })

  it('renders the search input', () => {
    const wrapper = createWrapper()

    const input = wrapper.find('input')

    expect(input.exists()).toBe(true)
    expect(input.attributes('placeholder')).toContain('Search products')
  })

  it('emits search event after debounce when typing', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('iphone')

    jest.advanceTimersByTime(300)

    expect(wrapper.emitted('search')).toBeTruthy()

    const emitted = wrapper.emitted('search')![0]

    expect(emitted[0]).toBe('iphone')
    expect(emitted[1]).toHaveLength(1)
  })

  it('filters products correctly', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('pixel')

    jest.advanceTimersByTime(300)

    const emitted = wrapper.emitted('search')![0][1]

    expect(emitted).toEqual([
      { id: 3, name: 'Google Pixel' }
    ])
  })

  it('shows result count when searching', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('galaxy')

    jest.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('1 result')
  })

  it('shows multiple results correctly', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('g')

    jest.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('2 results')
  })

  it('shows preview info when results exist', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('iphone')

    jest.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Showing')
    expect(wrapper.text()).toContain('products')
  })

  it('shows no results message when nothing matches', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('nokia')

    jest.advanceTimersByTime(300)
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('No products found')
  })

  it('returns all products when search query is cleared', async () => {
  const wrapper = createWrapper()
  const input = wrapper.find('input')

  await input.setValue('iphone')
  jest.advanceTimersByTime(300)

  await input.setValue('')
  jest.advanceTimersByTime(300)

  const emittedEvents = wrapper.emitted('search')
  expect(emittedEvents).toBeTruthy()

  const lastEmit = emittedEvents![emittedEvents!.length - 1]

  expect(lastEmit[0]).toBe('')
  expect(lastEmit[1]).toHaveLength(products.length)
})

})