import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveIconPath, fallbackInitial } from './icons.js'

test('以 / 开头的本地路径转成相对路径', () => {
  assert.equal(resolveIconPath('/icons/github.svg'), './icons/github.svg')
  assert.equal(resolveIconPath('/icons/UP主管理.svg'), './icons/UP主管理.svg')
})

test('相对路径与外链原样返回', () => {
  assert.equal(resolveIconPath('icons/Nuxt.png'), 'icons/Nuxt.png')
  assert.equal(resolveIconPath('https://pinia.vuejs.org/logo.svg'), 'https://pinia.vuejs.org/logo.svg')
  assert.equal(resolveIconPath('http://file.1foo.com/a.png'), 'http://file.1foo.com/a.png')
})

test('空值与非字符串返回空串', () => {
  assert.equal(resolveIconPath(''), '')
  assert.equal(resolveIconPath(undefined), '')
  assert.equal(resolveIconPath(null), '')
  assert.equal(resolveIconPath(42), '')
})

test('兜底首字：英文大写、中文取首字、空值问号', () => {
  assert.equal(fallbackInitial('github'), 'G')
  assert.equal(fallbackInitial('语雀'), '语')
  assert.equal(fallbackInitial('  rust'), 'R')
  assert.equal(fallbackInitial(''), '?')
  assert.equal(fallbackInitial('   '), '?')
  assert.equal(fallbackInitial(undefined), '?')
})
