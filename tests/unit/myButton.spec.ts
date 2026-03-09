import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MyButton from '@/components/ui/MyButton.vue'

const createWrapper = (
  props: Partial<{
    label?: string
    disabled?: boolean
    color?: 'primary' | 'success' | 'danger' | 'gray'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
  }> = {},
  slots = {}
) =>
  mount(MyButton, {
    props: {
      label: 'Click me',
      disabled: false,
      color: 'primary',
      size: 'md',
      fullWidth: true,
      ...props
    },
    slots
  })

describe('MyButton.vue', () => {
  it('renders a button element', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('renders the label when no slot is provided', () => {
    const wrapper = createWrapper({ label: 'Submit' })

    expect(wrapper.find('button').text()).toBe('Submit')
  })

  it('renders slot content instead of label when slot is provided', () => {
    const wrapper = createWrapper(
      { label: 'Submit' },
      { default: 'Custom Slot Content' }
    )

    expect(wrapper.find('button').text()).toBe('Custom Slot Content')
  })

  it('emits click when clicked', async () => {
    const wrapper = createWrapper()
    const button = wrapper.find('button')

    await button.trigger('click')

    expect(wrapper.emitted('click')).toBeTruthy()
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('is disabled when disabled prop is true', () => {
    const wrapper = createWrapper({ disabled: true })
    const button = wrapper.find('button')

    expect(button.attributes('disabled')).toBeDefined()
    expect((button.element as HTMLButtonElement).disabled).toBe(true)
  })

  it('does not emit click when disabled', async () => {
    const wrapper = createWrapper({ disabled: true })
    const button = wrapper.find('button')

    await button.trigger('click')

    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('applies default props classes correctly', () => {
    const wrapper = createWrapper()
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'w-full',
        'px-4',
        'py-2',
        'sm:py-3',
        'text-sm',
        'sm:text-base',
        'bg-linear-to-r',
        'from-orange-500',
        'to-red-500',
        'hover:from-orange-600',
        'hover:to-red-600',
        'text-white',
        'font-bold',
        'rounded-lg',
        'cursor-pointer',
        'transition-all',
        'duration-200',
        'shadow-md',
        'hover:shadow-lg'
      ])
    )
  })

  it('applies success color classes', () => {
    const wrapper = createWrapper({ color: 'success' })
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'bg-green-500',
        'hover:bg-green-600',
        'text-white'
      ])
    )
  })

  it('applies danger color classes', () => {
    const wrapper = createWrapper({ color: 'danger' })
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'bg-red-500',
        'hover:bg-red-600',
        'text-white'
      ])
    )
  })

  it('applies gray color classes', () => {
    const wrapper = createWrapper({ color: 'gray' })
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'bg-gray-300',
        'hover:bg-gray-400',
        'text-gray-800'
      ])
    )
  })

  it('applies small size classes', () => {
    const wrapper = createWrapper({ size: 'sm' })
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'px-2',
        'py-1',
        'text-xs',
        'sm:text-sm'
      ])
    )
  })

  it('applies large size classes', () => {
    const wrapper = createWrapper({ size: 'lg' })
    const classes = wrapper.find('button').classes()

    expect(classes).toEqual(
      expect.arrayContaining([
        'px-6',
        'py-3',
        'sm:py-4',
        'text-base',
        'sm:text-lg'
      ])
    )
  })

  it('applies full width class by default', () => {
    const wrapper = createWrapper()

    expect(wrapper.find('button').classes()).toContain('w-full')
  })

  it('does not apply full width class when fullWidth is false', () => {
    const wrapper = createWrapper({ fullWidth: false })

    expect(wrapper.find('button').classes()).not.toContain('w-full')
  })
})