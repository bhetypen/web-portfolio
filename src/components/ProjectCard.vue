<template>
  <div class="card h-100 border-0 shadow-sm project-card__hover">
    <!-- Media -->
    <div class="ratio ratio-16x9 overflow-hidden rounded-top position-relative">
      <img
          :src="project.img"
          class="w-100 h-100 object-fit-cover"
          :alt="project.title"
          loading="lazy"
      />
      <span
          v-if="project.status"
          class="badge bg-dark position-absolute m-2"
          style="bottom:0; left:0;"
      >
        {{ project.status }}
      </span>
    </div>

    <!-- Body -->
    <div class="card-body p-3">
      <h5 class="card-title mb-2 text-dark fw-semibold">{{ project.title }}</h5>
      <p class="card-text text-muted mb-3 line-clamp-3">{{ project.description }}</p>

      <!-- Stack display only -->
      <div class="tech-badges">
        <span
            v-for="t in tags"
            :key="`${project.title}-${t}`"
            class="badge text-muted border me-2 mb-2"
        >
          {{ t }}
        </span>
      </div>
    </div>

    <!-- Footer -->
    <div class="card-footer bg-transparent border-0 pt-0 pb-3 px-3">
      <a
          :href="project.href || '#'"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-dark btn-sm w-100"
          :class="{ disabled: !project.href }"
          :aria-disabled="!project.href"
          :tabindex="project.href ? 0 : -1"
      >
        View Project
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: { type: Object, required: true }
})

const tags = computed(() =>
    String(props.project.stack || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
)
</script>

<style scoped>
.project-card__hover {
  transition: transform .2s ease, box-shadow .2s ease;
  border-radius: .85rem;
}
.project-card__hover:hover,
.project-card__hover:focus-within {
  transform: translateY(-4px);
  box-shadow: 0 0.5rem 1.25rem rgba(0,0,0,.12);
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.object-fit-cover { object-fit: cover; }

.tech-badges {
  display: flex;
  flex-wrap: wrap; /* negative margin to balance inner spacing */
  gap: 0 0.5rem;
}

.tech-badges .badge {
  padding: 0.25rem;
  font-size: 0.85rem;
  border-radius: 1px;
}

</style>
