import { mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import { CFormInput as Component } from '../../../index'

const ComponentName = 'CFormInput'

const defaultWrapper = mount(Component, {
  propsData: {},
  slots: {
    default: 'Default slot',
  },
})

const customWrapper = mount(Component, {
  propsData: {
    disabled: true,
    invalid: true,
    plainText: true,
    readonly: true,
    size: 'lg',
    type: 'color',
    valid: true,
  },
  slots: {
    default: 'Default slot',
  },
})

const customWrapperTwo = mount(Component, {
  propsData: {
    disabled: true,
    invalid: true,
    plainText: false,
    readonly: true,
    size: 'lg',
    type: 'color',
    valid: true,
  },
  slots: {
    default: 'Default slot',
  },
})

describe(`Loads and display ${ComponentName} component`, () => {
  it('has a name', () => {
    expect(Component.name).toMatch(ComponentName)
  })
  it('renders correctly', () => {
    expect(defaultWrapper.html()).toMatchSnapshot()
  })
  it('contain slots and classes', () => {
    expect(defaultWrapper.text()).toContain('Default slot')
    expect(defaultWrapper.find('input').classes('form-control')).toBe(true)
  })
})

describe(`Customize ${ComponentName} component`, () => {
  it('renders correctly', () => {
    expect(customWrapper.html()).toMatchSnapshot()
  })
  it('contain slots and classes', () => {
    expect(customWrapper.text()).toContain('Default slot')
    expect(customWrapper.find('input').classes('form-control-plaintext')).toBe(true)
    expect(customWrapper.find('input').classes('form-control-color')).toBe(true)
    expect(customWrapper.find('input').classes('form-control-lg')).toBe(true)
    expect(customWrapper.find('input').classes('is-invalid')).toBe(true)
    expect(customWrapper.find('input').classes('is-valid')).toBe(true)
  })
})

describe(`Customize (two) ${ComponentName} component`, () => {
  it('renders correctly', () => {
    expect(customWrapperTwo.html()).toMatchSnapshot()
  })
  it('contain slots and classes', () => {
    expect(customWrapperTwo.text()).toContain('Default slot')
    expect(customWrapperTwo.find('input').classes('form-control')).toBe(true)
    expect(customWrapper.find('input').classes('form-control-color')).toBe(true)
    expect(customWrapper.find('input').classes('form-control-lg')).toBe(true)
    expect(customWrapper.find('input').classes('is-invalid')).toBe(true)
    expect(customWrapper.find('input').classes('is-valid')).toBe(true)
  })
})

describe(`${ComponentName} inputRef`, () => {
  it.each([
    ['without a label', {}],
    ['with a label', { id: 'phone', label: 'Phone' }],
    ['with a floating label', { floatingLabel: 'Phone', id: 'phone' }],
  ])('exposes the native input %s', (_, props) => {
    const wrapper = mount(Component, { props })
    const { inputRef } = wrapper.vm as unknown as { inputRef: HTMLInputElement }

    expect(inputRef).toBeInstanceOf(HTMLInputElement)
    expect(inputRef).toBe(wrapper.find('input').element)
  })

  it('keeps the props readable through a template ref', async () => {
    const field = ref<{ inputRef: HTMLInputElement; modelValue: string; type: string }>()
    const value = ref('abc')
    mount({
      render: () => h(Component, { modelValue: value.value, ref: field, type: 'tel' }),
    })

    expect(field.value?.modelValue).toBe('abc')
    expect(field.value?.type).toBe('tel')
    expect(field.value?.inputRef).toBeInstanceOf(HTMLInputElement)

    value.value = 'abcd'
    await nextTick()

    expect(field.value?.modelValue).toBe('abcd')
  })
})
