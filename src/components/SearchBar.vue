<script setup>
const model = defineModel({ type: String, default: '' });
</script>

<template>
  <div class="search">
    <input v-model="model" placeholder="Rechercher un médicament..." />
  </div>
</template>

<style scoped>
.search {
  margin-bottom: 24px;
}

.search input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 16px;
  background: var(--bg);
  color: var(--text-h);
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.search input:focus {
  outline: none;
  border-color: var(--accent);
}

.search input::placeholder {
  color: var(--text);
}
</style>
