<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { fallbackInitial, resolveIconPath } from '../utils/icons.js'

const props = defineProps({
  item: { type: Object, required: true }
})

const iconFailed = ref(false)
const descRef = ref(null)
const isTruncated = ref(false)
let observer

const iconSrc = computed(() => resolveIconPath(props.item.icon))
const initial = computed(() => fallbackInitial(props.item.title))

// 描述固定一行，只有被截断时才在悬浮时显示完整内容
const measure = () => {
  const el = descRef.value
  isTruncated.value = !!el && el.scrollWidth > el.clientWidth + 1
}

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && descRef.value) {
    observer = new ResizeObserver(measure)
    observer.observe(descRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <el-tooltip
    :content="item.description"
    placement="top"
    :disabled="!isTruncated"
    :show-after="200"
  >
    <a class="nav-card" :href="item.url" target="_blank" rel="noopener noreferrer">
      <img
        v-if="iconSrc && !iconFailed"
        class="nav-card__icon"
        :src="iconSrc"
        alt=""
        @error="iconFailed = true"
      />
      <span v-else class="nav-card__icon nav-card__icon--fallback" aria-hidden="true">{{ initial }}</span>
      <span class="nav-card__body">
        <span class="nav-card__title">{{ item.title }}</span>
        <span v-if="item.description" ref="descRef" class="nav-card__desc">{{ item.description }}</span>
      </span>
    </a>
  </el-tooltip>
</template>

<style scoped>
.nav-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
  background-color: var(--bg-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.nav-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

.nav-card:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: 2px;
}

.nav-card__icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
}

.nav-card__icon--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-active);
  color: var(--brand-strong);
  font-size: 18px;
  font-weight: 600;
}

.nav-card__body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.nav-card__title {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text-primary);
}

.nav-card__desc {
  margin-top: 6px;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.55;
  color: var(--text-muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .nav-card {
    padding: 14px;
  }

  .nav-card__icon {
    width: 36px;
    height: 36px;
  }

  .nav-card__desc {
    display: none;
  }
}
</style>
