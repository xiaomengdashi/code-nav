<script setup>
import { ref } from 'vue'
import sectionsData from './sections.json'
import BackToTop from './components/BackToTop.vue'
import SectionBlock from './components/SectionBlock.vue'
import SideNav from './components/SideNav.vue'
import { useBreakpoint } from './composables/useBreakpoint.js'

const sections = sectionsData
const isCollapsed = ref(false)
const drawerOpen = ref(false)

const { isMobile } = useBreakpoint(() => {
  // 跨断点时回到默认状态：桌面展开侧栏，移动端关闭抽屉
  isCollapsed.value = false
  drawerOpen.value = false
})

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const selectSection = (index) => {
  drawerOpen.value = false
  scrollTo(`section-${index + 1}`)
}

const selectSubsection = (sectionIndex, subIndex) => {
  drawerOpen.value = false
  scrollTo(`subsection-${sectionIndex + 1}-${subIndex + 1}`)
}
</script>

<template>
  <div class="app" :class="{ 'app--collapsed': isCollapsed }">
    <aside v-if="!isMobile" class="app__sidebar">
      <SideNav
        :sections="sections"
        :collapsed="isCollapsed"
        @select-section="selectSection"
        @select-subsection="selectSubsection"
        @toggle-collapse="isCollapsed = !isCollapsed"
      />
    </aside>

    <el-drawer
      v-model="drawerOpen"
      class="app__drawer"
      direction="ltr"
      size="260px"
      :with-header="false"
      :lock-scroll="false"
    >
      <SideNav
        :sections="sections"
        :show-toggle="false"
        @select-section="selectSection"
        @select-subsection="selectSubsection"
      />
    </el-drawer>

    <div class="app__body">
      <header v-if="isMobile" class="app__mobile-bar">
        <button type="button" aria-label="打开菜单" @click="drawerOpen = true">
          <img src="/icons/折叠菜单.svg" alt="" />
        </button>
        <span>网址收藏</span>
      </header>

      <main class="app__main">
        <SectionBlock
          v-for="(section, index) in sections"
          :key="index"
          :section="section"
          :index="index"
        />
      </main>

      <footer class="app__footer">© 2024-2025 编程导航 | 所有权利保留</footer>
    </div>

    <BackToTop />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

.app__sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  width: var(--sidebar-width);
  background-color: var(--sidebar-bg);
  transition: width 0.2s ease;
}

.app--collapsed .app__sidebar {
  width: var(--sidebar-collapsed-width);
}

.app__body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  margin-left: var(--sidebar-width);
  transition: margin-left 0.2s ease;
}

.app--collapsed .app__body {
  margin-left: var(--sidebar-collapsed-width);
}

.app__mobile-bar {
  position: sticky;
  top: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 10px;
  height: var(--mobile-bar-height);
  padding: 0 14px;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border);
}

.app__mobile-bar button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background-color: transparent;
  cursor: pointer;
}

.app__mobile-bar img {
  width: 20px;
  height: 20px;
  filter: brightness(0) opacity(0.6);
}

.app__mobile-bar span {
  font-size: 16px;
  font-weight: 700;
}

.app__main {
  flex: 1;
  width: 100%;
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 32px 36px;
}

.app__footer {
  padding: 20px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--text-muted);
  text-align: center;
}

@media (max-width: 768px) {
  .app__body {
    margin-left: 0;
  }

  .app__main {
    padding: 16px;
  }
}
</style>
