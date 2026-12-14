<script setup>
import NavCard from './NavCard.vue'

defineProps({
  section: { type: Object, required: true },
  index: { type: Number, required: true }
})
</script>

<template>
  <section :id="`section-${index + 1}`" class="section">
    <h2 class="section__title">{{ section.title }}</h2>

    <template v-if="section.subsections && section.subsections.length">
      <div
        v-for="(subsection, subIndex) in section.subsections"
        :key="subIndex"
        :id="`subsection-${index + 1}-${subIndex + 1}`"
        class="subsection"
      >
        <h3 class="subsection__title">{{ subsection.title }}</h3>
        <div class="card-grid">
          <NavCard v-for="(item, itemIndex) in subsection.items" :key="itemIndex" :item="item" />
        </div>
      </div>
    </template>

    <div v-else class="card-grid">
      <NavCard v-for="(item, itemIndex) in section.items" :key="itemIndex" :item="item" />
    </div>
  </section>
</template>

<style scoped>
.section {
  margin-bottom: 32px;
  scroll-margin-top: 24px;
}

.section__title {
  margin: 0 0 18px;
  padding-left: 12px;
  border-left: 4px solid #409eff;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
}

.subsection {
  margin-bottom: 24px;
  padding-left: 16px;
  scroll-margin-top: 24px;
}

.subsection__title {
  margin: 0 0 14px;
  padding-left: 10px;
  border-left: 3px solid #67c23a;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-secondary);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .section {
    margin-bottom: 24px;
  }

  /* 移动端顶部有 sticky 顶栏，跳转时要让出它的高度 */
  .section,
  .subsection {
    scroll-margin-top: calc(var(--mobile-bar-height) + 24px);
  }

  .section__title {
    font-size: 19px;
  }

  .card-grid {
    gap: 12px;
  }
}
</style>
