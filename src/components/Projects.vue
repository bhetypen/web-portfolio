<template>
  <section id="projects" class="col-12 mb-5 min-vh-100 p-lg-5">
    <div class="container p-md-5">
      <!-- Header -->
      <div class="text-center mb-5">
        <h2 class="fw-bold mb-2">My Projects</h2>
      </div>

      <!-- Global Tech Filter GRID (single-select) -->
      <div class="tech-grid mb-4" role="radiogroup" aria-label="Filter by tech">
        <button
            v-for="tag in uniqueStacks"
            :key="tag"
            type="button"
            class="btn btn-sm tech-chip"
            :class="selectedTag === tag ? 'btn-dark text-white' : 'btn-outline-dark text-white'"
            role="radio"
            :aria-checked="selectedTag === tag"
            @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>

        <button
            v-if="selectedTag"
            type="button"
            class="btn btn-sm btn-link tech-chip-clear"
            @click="selectedTag = null"
        >
          Clear
        </button>
      </div>

      <!-- Empty state -->
      <div v-if="!filteredProjects.length" class="text-center py-5">
        <div class="display-6 mb-2">No results</div>
        <p class="text-muted mb-4">Try selecting another tech or clear the filter.</p>
        <button class="btn btn-outline-dark btn-sm" @click="resetFilters">Reset</button>
      </div>

      <!-- Grid -->
      <div v-else class="row row-cols-1 row-cols-sm-2 g-4">
        <div v-for="p in filteredProjects" :key="p.title" class="d-flex project-wrapper">
          <ProjectCard :project="p" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProjectCard from './ProjectCard.vue'
import projects from '../data/projects.json'

const selectedTag = ref(null) // single-select filter

// Turn stack string into array
const asArray = s =>
    String(s || '')
        .split(',')
        .map(x => x.trim())
        .filter(Boolean)

// Unique tech tags across all projects
const uniqueStacks = computed(() => {
  const set = new Set()
  projects.forEach(p => asArray(p.stack).forEach(t => set.add(t)))
  return [...set].sort((a, b) => a.localeCompare(b))
})

// Toggle filter
function toggleTag(tag) {
  selectedTag.value = selectedTag.value === tag ? null : tag
}

// Project filter
function matches(p) {
  if (!selectedTag.value) return true
  return asArray(p.stack).includes(selectedTag.value)
}

// Filtered list
const filteredProjects = computed(() => {
  return projects.filter(matches)
})

function resetFilters() {
  selectedTag.value = null
}
</script>

<style scoped>
/* Tech filter grid */
.tech-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-chip {
  flex: 0 0 auto;
  padding: 0.375rem 0.75rem;
  line-height: 1.2;
}

.tech-chip-clear {
  grid-column: 1 / -1;
}

.project-wrapper {
  padding: 0.5rem;
}
</style>
