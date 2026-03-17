<template>
  <div class="home">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <EducationSection />
    <CertificationsSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '../components/sections/HeroSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import SkillsSection from '../components/sections/SkillsSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import ExperienceSection from '../components/sections/ExperienceSection.vue'
import EducationSection from '../components/sections/EducationSection.vue'
import CertificationsSection from '../components/sections/CertificationsSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
}
</style>
