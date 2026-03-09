import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MySort from '@/components/Feature/MySort.vue'

 
describe('MySort', () => {
  it('renders the sort dropdown', () => {
    const wrapper = mount(MySort, {
      props: {
        modelValue: ''
      }
    })
    expect(wrapper.find('select').exists()).toBe(true)
  })

  it('displays all sort options', () => {
    const wrapper = mount(MySort, {
      props: {
        modelValue: ''
      }
    })
    const options = wrapper.findAll('option')
    expect(options).toHaveLength(5) // No sorting + 4 sort options
  })

  it('emits update:modelValue when selection changes', async () => {
    const wrapper = mount(MySort, {
      props: {
        modelValue: ''
      }
    })
    await wrapper.find('select').setValue('name-asc')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['name-asc'])
  })

  it('displays the selected sort option', async () => {
    const wrapper = mount(MySort, {
      props: {
        modelValue: 'name-desc'
      }
    })
    expect(wrapper.find('select').element.value).toBe('name-desc')
  })

  it('has correct option values', () => {
    const wrapper = mount(MySort, {
      props: {
        modelValue: ''
      }
    })
    const options = wrapper.findAll('option')
    const values = options.map(opt => opt.element.value)
    expect(values).toEqual(['', 'name-asc', 'name-desc', 'category-asc', 'category-desc'])
  })
})
