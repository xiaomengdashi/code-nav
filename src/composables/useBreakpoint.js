import { onMounted, onUnmounted, ref } from 'vue'

const MOBILE_MAX_WIDTH = 768

/**
 * 响应式断点。isMobile 初值按当前窗口宽度同步计算（避免首屏闪烁），
 * 之后只在跨断点时更新并回调，不会每次 resize 都触发。
 */
export function useBreakpoint(onChange) {
  const isMobile = ref(window.innerWidth <= MOBILE_MAX_WIDTH)
  let previous = isMobile.value

  const update = () => {
    const next = window.innerWidth <= MOBILE_MAX_WIDTH
    if (next === previous) return
    previous = next
    isMobile.value = next
    onChange?.(next)
  }

  onMounted(() => {
    window.addEventListener('resize', update)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', update)
  })

  return { isMobile }
}
