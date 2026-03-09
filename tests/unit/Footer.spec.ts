import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import Footer from '@/components/layout/Footer.vue'

describe('Footer.vue', () => {
  it('renders the footer element', () => {
    const wrapper = mount(Footer)

    expect(wrapper.find('footer').exists()).toBe(true)
  })

  it('displays the correct copyright text', () => {
    const wrapper = mount(Footer)

    expect(wrapper.text()).toContain('© 2026 MyStore. All rights reserved.')
  })

  it('applies the expected styling classes', () => {
    const wrapper = mount(Footer)
    const footer = wrapper.find('footer')

    expect(footer.classes()).toEqual(
      expect.arrayContaining([
        'bg-linear-to-r',
        'from-gray-900',
        'to-gray-800',
        'text-white',
        'shadow-2xl'
      ])
    )
  })
})