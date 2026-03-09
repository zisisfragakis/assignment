import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import Header from '@/components/layout/Header.vue'

const createWrapper = (props: Partial<{ cartCount: number }> = {}) =>
  mount(Header, {
    props: {
      cartCount: 0,
      ...props
    },
    global: {
      stubs: {
        NuxtLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>'
        },
        Transition: {
          template: '<slot />'
        }
      }
    }
  })

describe('Header.vue', () => {
  it('renders the header element', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('header').exists()).toBe(true)
  })

  it('renders the store brand', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('✨ MyStore')
  })

  it('renders the main navigation links', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Home')
    expect(wrapper.text()).toContain('Cart')
    expect(wrapper.text()).toContain('About')
    expect(wrapper.text()).toContain('Contact')
  })

  it('renders the correct NuxtLink destinations', () => {
    const wrapper = createWrapper()
    const links = wrapper.findAll('a')

    const hrefs = links.map(link => link.attributes('href'))

    expect(hrefs).toContain('/')
    expect(hrefs).toContain('/cart')
  })

  it('displays the cart badge when cartCount is greater than 0', () => {
    const wrapper = createWrapper({ cartCount: 3 })

    const badge = wrapper.find('span.absolute')

    expect(badge.exists()).toBe(true)
    expect(badge.text()).toBe('3')
  })

  it('does not display the cart badge when cartCount is 0', () => {
    const wrapper = createWrapper({ cartCount: 0 })

    expect(wrapper.find('span.absolute').exists()).toBe(false)
  })

  it('updates the cart badge when cartCount prop changes', async () => {
    const wrapper = createWrapper({ cartCount: 1 })

    expect(wrapper.find('span.absolute').text()).toBe('1')

    await wrapper.setProps({ cartCount: 5 })
    await wrapper.vm.$nextTick()

    const badge = wrapper.find('span.absolute')
    expect(badge.exists()).toBe(true)
    expect(badge.text()).toBe('5')
  })

  it('applies the expected header styling classes', () => {
    const wrapper = createWrapper()
    const header = wrapper.find('header')

    expect(header.classes()).toEqual(
      expect.arrayContaining([
        'bg-linear-to-r',
        'from-orange-500',
        'via-red-500',
        'to-pink-600',
        'text-white',
        'shadow-xl'
      ])
    )
  })

  it('applies the expected cart badge styling classes', () => {
    const wrapper = createWrapper({ cartCount: 2 })
    const badge = wrapper.find('span.absolute')

    expect(badge.classes()).toEqual(
      expect.arrayContaining([
        'absolute',
        '-top-4',
        '-right-4',
        'bg-yellow-400',
        'text-red-600',
        'text-xs',
        'rounded-full',
        'w-6',
        'h-6',
        'flex',
        'items-center',
        'justify-center',
        'font-bold',
        'shadow-lg'
      ])
    )
  })
})