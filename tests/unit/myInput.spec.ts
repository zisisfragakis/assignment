import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MyInput from '@/components/ui/MyInput.vue'

const createWrapper = (
  props: Partial<{ modelValue: string; placeholder?: string }> = {}
) =>
  mount(MyInput, {
    props: {
      modelValue: 'initial value',
      placeholder: 'Type here...',
      ...props
    }
  })

describe('MyInput.vue', () => {
  it('renders an input element', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('input').exists()).toBe(true)
  })

  it('displays the current modelValue', () => {
    const wrapper = createWrapper({ modelValue: 'hello world' })

    expect(wrapper.find('input').element.value).toBe('hello world')
  })

  it('displays the placeholder when provided', () => {
    const wrapper = createWrapper({ placeholder: 'Enter your name' })

    expect(wrapper.find('input').attributes('placeholder')).toBe('Enter your name')
  })

  it('emits update:modelValue with the typed value on input', async () => {
    const wrapper = createWrapper()
    const input = wrapper.find('input')

    await input.setValue('new text')

    const emitted = wrapper.emitted('update:modelValue')

    expect(emitted).toBeTruthy()
    expect(emitted).toHaveLength(1)
    expect(emitted?.[0]).toEqual(['new text'])
  })

  it('updates the input value when modelValue prop changes', async () => {
    const wrapper = createWrapper({ modelValue: 'before' })

    await wrapper.setProps({ modelValue: 'after' })

    expect(wrapper.find('input').element.value).toBe('after')
  })

  it('does not render placeholder attribute when none is provided', () => {
    const wrapper = createWrapper({ placeholder: undefined })

    expect(wrapper.find('input').attributes('placeholder')).toBeUndefined()
  })
})