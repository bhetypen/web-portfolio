<script setup>
import Navbar from "./components/Navbar.vue"
import Hero from "./components/Hero.vue"
import AboutMe from "./components/AboutMe.vue"
import Projects from "./components/Projects.vue"
import Tools from "./components/Tools.vue"
import Contact from "./components/Contact.vue"
</script>

<template>
  <input type="checkbox" id="sidebarToggle" checked />

  <!-- Toggle Button -->
  <label for="sidebarToggle" class="toggle-btn">
    <i class="fa fa-bars"></i>
  </label>

  <div class="wrapper">
    <!-- Fixed left sidebar -->
    <Navbar />

    <!-- Main content area that shifts with sidebar -->
    <main id="content">
      <!-- hero flush at the top -->
      <section class="hero-section">
        <Hero />
      </section>

      <!-- Optional inner container -->
      <div class="container">
        <AboutMe />
        <Projects />
        <Tools />
        <Contact />
      </div>
    </main>
  </div>
</template>

<style scoped>
/* optional: keep toggle button above content */
.toggle-btn { position: fixed; z-index: 9999; }
</style>
