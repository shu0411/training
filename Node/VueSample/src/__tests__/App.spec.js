import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('トップ画面の見出しとWelcomeの内容が表示される', () => {
    const wrapper = mount(App)
    expect(wrapper.find('h1').text()).toBe('You did it!')
    expect(wrapper.text()).toContain('Documentation')
  })
})
