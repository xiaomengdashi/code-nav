/**
 * 图标路径归一化与兜底。
 *
 * sections.json 里的本地图标写成 `/icons/x.svg`。站点部署在子路径
 * （GitHub Pages 的 /code-nav/）时，浏览器会把它解析到站点根目录而 404，
 * 所以统一转成相对当前页面的 `./icons/x.svg`，根路径和子路径都能解析。
 * 已经是相对路径或外链（http/https）的原样返回。
 *
 * 这里不使用 import.meta.env，这样 Node 可以直接跑单元测试。
 */
export function resolveIconPath(path) {
  if (typeof path !== 'string' || path === '') return ''
  return path.startsWith('/') ? `.${path}` : path
}

/** 图标加载失败时色块里显示的字：标题第一个字符，英文转大写。 */
export function fallbackInitial(title) {
  if (typeof title !== 'string') return '?'
  const first = title.trim().charAt(0)
  return first === '' ? '?' : first.toUpperCase()
}
