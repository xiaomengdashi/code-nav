<script setup>
import { resolveIconPath } from '../utils/icons.js'

defineProps({
  sections: { type: Array, required: true },
  collapsed: { type: Boolean, default: false },
  showToggle: { type: Boolean, default: true }
})

const emit = defineEmits(['select-section', 'select-subsection', 'toggle-collapse'])

// 只在侧栏使用的短标签：让 10 个顶层分区的文字长度尽量一致，避免长短参差。
// 内容区的大标题仍用 sections.json 里的原始 title。
const MENU_LABELS = {
  'C/C++生态': 'C++生态'
}

const menuLabel = (title) => MENU_LABELS[title] ?? title
</script>

<template>
  <div class="side-nav" :class="{ 'side-nav--collapsed': collapsed }">
    <div class="side-nav__brand">
      <img class="side-nav__logo" src="/logo.png" alt="" />
      <span v-if="!collapsed" class="side-nav__name">网址收藏</span>
      <button
        v-if="showToggle"
        class="side-nav__toggle"
        type="button"
        :aria-label="collapsed ? '展开侧栏' : '折叠侧栏'"
        @click="emit('toggle-collapse')"
      >
        <img src="/icons/折叠菜单.svg" alt="" />
      </button>
    </div>

    <el-menu
      class="side-nav__menu"
      :collapse="collapsed"
      :collapse-transition="false"
      default-active="1"
    >
      <template v-for="(section, index) in sections" :key="index">
        <el-sub-menu
          v-if="section.subsections && section.subsections.length"
          :index="String(index + 1)"
        >
          <template #title>
            <img class="side-nav__icon" :src="resolveIconPath(section.icon)" alt="" />
            <span class="side-nav__label">{{ menuLabel(section.title) }}</span>
          </template>
          <el-menu-item
            v-for="(subsection, subIndex) in section.subsections"
            :key="subIndex"
            :index="`${index + 1}-${subIndex + 1}`"
            @click="emit('select-subsection', index, subIndex)"
          >
            <img class="side-nav__sub-icon" :src="resolveIconPath(subsection.icon)" alt="" />
            <span class="side-nav__sub-label">{{ subsection.title }}</span>
          </el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="String(index + 1)" @click="emit('select-section', index)">
          <img class="side-nav__icon" :src="resolveIconPath(section.icon)" alt="" />
          <span class="side-nav__label">{{ menuLabel(section.title) }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<style scoped>
.side-nav {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--sidebar-bg);
}

.side-nav__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 8px;
  padding: 22px 6px 16px;
  border-bottom: 1px solid var(--sidebar-border);
}

.side-nav--collapsed .side-nav__brand {
  flex-direction: column;
  gap: 8px;
  padding: 16px 0 12px;
}

.side-nav__logo {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 10px;
}

.side-nav__name {
  overflow: hidden;
  font-size: 16px;
  font-weight: 700;
  color: var(--sidebar-text-active);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.side-nav__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  margin-left: auto;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background-color: transparent;
  cursor: pointer;
}

.side-nav--collapsed .side-nav__toggle {
  margin-left: 0;
}

.side-nav__toggle:hover {
  background-color: var(--sidebar-hover-bg);
}

.side-nav__toggle img {
  width: 18px;
  height: 18px;
  opacity: 0.8;
}

.side-nav__menu {
  flex: 1;
  overflow-y: auto;
  border-right: none;
  --el-menu-bg-color: transparent;
  --el-menu-text-color: var(--sidebar-text);
  --el-menu-active-color: var(--sidebar-text-active);
  --el-menu-hover-bg-color: var(--sidebar-hover-bg);
  --el-menu-hover-text-color: var(--sidebar-text-active);
  --el-menu-item-height: 40px;
  --el-menu-sub-item-height: 40px;
  --el-menu-item-font-size: 14px;
  --el-menu-base-level-padding: 12px;
  --el-menu-level-padding: 12px;
  --el-menu-icon-width: 40px;
}

.side-nav__menu.el-menu--collapse {
  width: var(--sidebar-collapsed-width);
}

.side-nav__menu :deep(.el-menu-item),
.side-nav__menu :deep(.el-sub-menu__title) {
  margin: 2px 8px;
  border-radius: var(--radius-md);
}

.side-nav__menu :deep(.el-menu-item.is-active) {
  background-color: var(--sidebar-active-bg);
  box-shadow: inset 3px 0 0 var(--sidebar-accent);
  font-weight: 500;
}

/* 顶层菜单文字统一占位宽度并两端对齐，让每项文字长度看起来一致。
   宽度取最长项（Rust生态 57px）附近，短标签只微调字距，不会明显拉开。 */
.side-nav__label {
  flex: 0 0 auto;
  width: 4.1em;
  text-align: justify;
  text-align-last: justify;
  white-space: nowrap;
}

.side-nav__sub-label {
  flex: 0 0 auto;
}

/* 折叠态不显示文字 */
.side-nav__menu.el-menu--collapse .side-nav__label,
.side-nav__menu.el-menu--collapse .side-nav__sub-label {
  display: none;
}

/* 顶层分区图标是纯白 SVG，深色侧栏上直接用 */
.side-nav__icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-right: 10px;
  opacity: 0.8;
}

/* 子分区图标颜色不一（不少是黑色），垫一个白色小底托保证在深色侧栏上看得清 */
.side-nav__sub-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  padding: 2px;
  border-radius: 4px;
  background-color: #fff;
  object-fit: contain;
}

.side-nav__menu :deep(.el-menu-item.is-active) .side-nav__icon,
.side-nav__menu :deep(.el-sub-menu.is-active > .el-sub-menu__title) .side-nav__icon {
  opacity: 1;
}

.side-nav__menu.el-menu--collapse .side-nav__icon {
  margin-right: 0;
}
</style>
