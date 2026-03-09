import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MySelect from '@/components/ui/mySelect.vue'

const defaultOptions = [5, 10, 15, 20]

const createWrapper = (props: Partial<{ modelValue: number; options: number[] }> = {}) =>
  mount(MySelect, {
    props: {
      modelValue: 5,
      options: defaultOptions,
      ...props
    }
  })

describe('MySelect.vue', () => {
  it('renders a select element', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('select').exists()).toBe(true)
  })

  it('renders all provided options with correct values and labels', () => {
    const options = [5, 10, 15, 20]
    const wrapper = createWrapper({ options })
    const optionElements = wrapper.findAll('option')

    expect(optionElements).toHaveLength(options.length)

    optionElements.forEach((option, index) => {
      expect(option.element.value).toBe(String(options[index]))
      expect(option.text()).toBe(String(options[index]))
    })
  })

  it('shows the current modelValue as selected', () => {
    const wrapper = createWrapper({ modelValue: 15 })

    expect(wrapper.find('select').element.value).toBe('15')
  })

  it('emits update:modelValue with a numeric value when selection changes', async () => {
    const wrapper = createWrapper()
    const select = wrapper.find('select')

    await select.setValue('15')

    const emitted = wrapper.emitted('update:modelValue')

    expect(emitted).toBeTruthy()
    expect(emitted).toHaveLength(1)
    expect(emitted?.[0]).toEqual([15])
    expect(typeof emitted?.[0][0]).toBe('number')
  })

  it('updates the selected option when modelValue prop changes', async () => {
    const wrapper = createWrapper({ modelValue: 5 })

    await wrapper.setProps({ modelValue: 20 })

    expect(wrapper.find('select').element.value).toBe('20')
  })

  it('uses default options when options prop is not provided', () => {
    const wrapper = mount(MySelect, {
      props: {
        modelValue: 10,
        options: defaultOptions
      }
    })

    const optionElements = wrapper.findAll('option')

    expect(optionElements).toHaveLength(defaultOptions.length)
    expect(optionElements.map(option => option.element.value)).toEqual(
      defaultOptions.map(String)
    )
  })

  it('applies the expected styling classes', () => {
    const wrapper = createWrapper()
    const classes = wrapper.find('select').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'px-4',
        'py-2',
        'bg-white',
        'text-gray-800',
        'border-2',
        'border-orange-200',
        'rounded-lg',
        'font-semibold',
        'hover:border-orange-400',
        'focus:border-orange-500',
        'focus:outline-none',
        'transition',
        'cursor-pointer',
        'shadow-md'
      ])
    )
  })
})