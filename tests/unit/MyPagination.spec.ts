import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import MyPagination from '../../app/components/Feature/MyPagination.vue'

const UiMySelectStub = {
  name: 'UiMySelect',
  props: ['modelValue', 'options'],
  emits: ['update:modelValue'],
  template: `
    <select
      data-testid="items-per-page-select"
      :value="modelValue"
      @change="$emit('update:modelValue', Number($event.target.value))"
    >
      <option
        v-for="option in options"
        :key="option"
        :value="option"
      >
        {{ option }}
      </option>
    </select>
  `
}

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

const createWrapper = (
  props: Partial<{
    currentPage: number
    totalPages: number
    itemsPerPage: number
  }> = {}
) =>
  mount(MyPagination, {
    props: {
      currentPage: 2,
      totalPages: 5,
      itemsPerPage: 10,
      ...props
    },
    global: {
      stubs: {
        UiMySelect: UiMySelectStub,
        UiMyButton: UiMyButtonStub
      }
    }
  })

const getAllButtons = (wrapper: ReturnType<typeof createWrapper>) =>
  wrapper.findAll('button')

const getPageButtons = (wrapper: ReturnType<typeof createWrapper>) =>
  getAllButtons(wrapper).filter(button => /^\d+$/.test(button.text()))

const getPreviousButton = (wrapper: ReturnType<typeof createWrapper>) =>
  getAllButtons(wrapper).find(button => button.text() === '← Previous')

const getNextButton = (wrapper: ReturnType<typeof createWrapper>) =>
  getAllButtons(wrapper).find(button => button.text() === 'Next →')

describe('MyPagination.vue', () => {
  it('renders the items per page label and selector', () => {
    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('Items per page:')
    expect(wrapper.find('[data-testid="items-per-page-select"]').exists()).toBe(true)
  })

  it('renders all page number buttons', () => {
    const wrapper = createWrapper({ totalPages: 5 })
    const pageButtons = getPageButtons(wrapper)

    expect(pageButtons).toHaveLength(5)
    expect(pageButtons.map(button => button.text())).toEqual(['1', '2', '3', '4', '5'])
  })

  it('renders the current page info', () => {
    const wrapper = createWrapper({ currentPage: 2, totalPages: 5 })

    expect(wrapper.text()).toContain('Page 2 of 5')
  })

  it('emits change-page with the next page when clicking Next', async () => {
    const wrapper = createWrapper({ currentPage: 2, totalPages: 5 })
    const nextButton = getNextButton(wrapper)

    expect(nextButton).toBeTruthy()

    await nextButton!.trigger('click')

    expect(wrapper.emitted('change-page')).toBeTruthy()
    expect(wrapper.emitted('change-page')![0]).toEqual([3])
  })

  it('emits change-page with the previous page when clicking Previous', async () => {
    const wrapper = createWrapper({ currentPage: 3, totalPages: 5 })
    const previousButton = getPreviousButton(wrapper)

    expect(previousButton).toBeTruthy()

    await previousButton!.trigger('click')

    expect(wrapper.emitted('change-page')).toBeTruthy()
    expect(wrapper.emitted('change-page')![0]).toEqual([2])
  })

  it('does not emit previous page when already on the first page', async () => {
    const wrapper = createWrapper({ currentPage: 1, totalPages: 5 })
    const previousButton = getPreviousButton(wrapper)

    expect(previousButton).toBeTruthy()
    expect(previousButton!.attributes('disabled')).toBeDefined()

    await previousButton!.trigger('click')

    expect(wrapper.emitted('change-page')).toBeFalsy()
  })

  it('does not emit next page when already on the last page', async () => {
    const wrapper = createWrapper({ currentPage: 5, totalPages: 5 })
    const nextButton = getNextButton(wrapper)

    expect(nextButton).toBeTruthy()
    expect(nextButton!.attributes('disabled')).toBeDefined()

    await nextButton!.trigger('click')

    expect(wrapper.emitted('change-page')).toBeFalsy()
  })

  it('emits change-page when clicking a specific page button', async () => {
    const wrapper = createWrapper({ currentPage: 2, totalPages: 5 })
    const pageFourButton = getPageButtons(wrapper).find(button => button.text() === '4')

    expect(pageFourButton).toBeTruthy()

    await pageFourButton!.trigger('click')

    expect(wrapper.emitted('change-page')).toBeTruthy()
    expect(wrapper.emitted('change-page')![0]).toEqual([4])
  })

  it('emits change-items-per-page when selector value changes', async () => {
    const wrapper = createWrapper({ itemsPerPage: 10 })
    const select = wrapper.find('[data-testid="items-per-page-select"]')

    await select.setValue('15')

    expect(wrapper.emitted('change-items-per-page')).toBeTruthy()
    expect(wrapper.emitted('change-items-per-page')![0]).toEqual([15])
  })

  it('applies active classes to the current page button', () => {
    const wrapper = createWrapper({ currentPage: 3, totalPages: 5 })
    const activeButton = getPageButtons(wrapper).find(button => button.text() === '3')

    expect(activeButton).toBeTruthy()
    expect(activeButton!.classes()).toEqual(
      expect.arrayContaining([
        'bg-linear-to-r',
        'from-orange-500',
        'to-red-500',
        'text-white',
        'shadow-lg'
      ])
    )
  })

  it('applies inactive classes to non-current page buttons', () => {
    const wrapper = createWrapper({ currentPage: 3, totalPages: 5 })
    const inactiveButton = getPageButtons(wrapper).find(button => button.text() === '2')

    expect(inactiveButton).toBeTruthy()
    expect(inactiveButton!.classes()).toEqual(
      expect.arrayContaining([
        'bg-white',
        'text-gray-800',
        'border',
        'border-gray-300',
        'hover:border-orange-400'
      ])
    )
  })
})