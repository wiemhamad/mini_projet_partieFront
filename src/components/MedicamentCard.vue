<script setup>
defineProps({
  med: { type: Object, required: true },
});

const emit = defineEmits(['edit', 'delete', 'plus', 'minus']);
</script>

<template>
  <div class="card" :class="{ off: med.indisponible }">
    <div class="left">
      <h3 class="title">
        {{ med.nom }}
        <span v-if="med.indisponible" class="badge">Indisponible</span>
      </h3>

      <p class="muted">{{ med.quantiteParUnite }}</p>

      <p class="line"><strong>Prix :</strong> {{ med.prixUnitaire }} €</p>

      <p class="line">
        <strong>Quantité :</strong> {{ med.unitesEnStock }}

        <span
          v-if="med.unitesEnStock < med.niveauDeReappro"
          class="stock-faible"
        >
          ⚠ Stock faible
        </span>

        <span v-else class="ok"> ✔ Stock OK </span>
      </p>
    </div>

    <img v-if="med.imageURL" class="img" :src="med.imageURL" alt="medicament" />

    <div class="actions">
      <button class="btn" @click="emit('edit', med)">Modifier</button>

      <button class="btn danger" @click="emit('delete', med.reference)">
        Supprimer
      </button>

      <div class="qte">
        <button class="btn" @click="emit('plus', med)">+1</button>
        <button class="btn" @click="emit('minus', med)">-1</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  transition: box-shadow 0.3s;
}

.card:hover {
  box-shadow: var(--shadow);
}

.card.off {
  opacity: 0.6;
}

.left {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  margin: 0;
  font-size: 20px;
  color: var(--text-h);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.badge {
  font-size: 12px;
  background: #ef4444;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: normal;
}

.muted {
  color: var(--text);
  font-size: 14px;
}

.line {
  margin: 0;
  color: var(--text);
}

.line strong {
  color: var(--text-h);
}
.stock-faible {
  color: #ff4d4d;
  font-weight: bold;
  animation: blink 1s infinite;
}

.ok {
  color: #4caf50;
}

@keyframes blink {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
  100% {
    opacity: 1;
  }
}
.reappro {
  color: #f59e0b;
  font-size: 14px;
}

.img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
  grid-row: 1 / 3;
}

.actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn {
  padding: 8px 16px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  color: var(--text-h);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn:hover {
  background: var(--accent-bg);
  border-color: var(--accent-border);
}

.btn.danger:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.5);
  color: #ef4444;
}

.qte {
  display: flex;
  gap: 8px;
  margin-left: auto;
}

@media (max-width: 768px) {
  .card {
    grid-template-columns: 1fr;
  }

  .img {
    grid-row: auto;
    width: 100%;
    height: 200px;
  }

  .actions {
    flex-direction: column;
  }

  .qte {
    margin-left: 0;
    flex-direction: row;
  }
}
</style>
