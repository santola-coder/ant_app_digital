<script setup>
import { onMounted } from "vue";

onMounted(() => {
  document.querySelectorAll(".particle").forEach((p) => {
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDelay = Math.random() * -30 + "s";
    p.style.animationDuration = 20 + Math.random() * 20 + "s";
  });
});
</script>

<template>
  <!-- Floating Particles Background -->
  <div class="particle-bg">
    <span v-for="n in 50" :key="n" class="particle"></span>
  </div>

  <!-- App Content -->
  <RouterView />
</template>

\
<!-- <style>
/* =========================
   PARTICLE BACKGROUND
========================= */
.particle-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ant-primary-700);
  opacity: 0.2;
  filter: blur(1px);
  animation: float linear infinite;
}

/* Size & opacity variation */
.particle:nth-child(3n) {
  width: 4px;
  height: 4px;
  opacity: 0.08;
}

.particle:nth-child(4n) {
  width: 8px;
  height: 8px;
  opacity: 0.15;
}

/* Floating motion */
@keyframes float {
  from {
    transform: translateY(110vh) translateX(0);
  }
  to {
    transform: translateY(-10vh) translateX(40px);
  }
}

/* Dark mode tuning */
[data-theme="dark"] .particle {
  opacity: 0.3;
  background: var(--ant-primary-700);
}
</style> -->

<style></style>
