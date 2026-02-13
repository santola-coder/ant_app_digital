<template>
  <transition name="scale">
      <div class="modal glass">
        <div class="confetti-icon">🎉</div>
        <h2>The result is...</h2>
        <div class="winner-name">{{ winner }}</div>
        <button @click="$emit('close')" class="close-btn">Excellent!</button>
      </div>
  </transition>
</template>

<script setup>
defineProps({
  winner: String
});
</script>

<style scoped>


.modal {
  padding: 3rem;
  border-radius: 32px;
  text-align: center;
  max-width: 450px;
  width: 90%;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  background: white; /* Make it solid white for visibility */
  z-index: 10000; /* abovex overlay */
}


.confetti-icon { font-size: 3rem; margin-bottom: 1rem; }

.winner-name {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 1.5rem 0 2rem;
  color: #f59e0b;
}

.close-btn {
  background: #1e293b;
  color: #f1f5f9;
  padding: 1rem 2.5rem;
  border: none;
  border-radius: 16px;
  font-weight: 700;
  cursor: pointer;
}

.scale-enter-active, .scale-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.scale-enter-from, .scale-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
