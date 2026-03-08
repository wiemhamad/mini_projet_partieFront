<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  initial: { type: Object, default: null },
});

const emit = defineEmits(['close', 'save']);

const nom = ref('');
const quantiteParUnite = ref('');
const prixUnitaire = ref(0);
const unitesEnStock = ref(0);
const niveauDeReappro = ref(0);
const indisponible = ref(false);
const imageURL = ref('');
const fournisseur = ref(1);

watch(
  () => props.initial,
  (val) => {
    nom.value = val?.nom ?? '';
    quantiteParUnite.value = val?.quantiteParUnite ?? '';
    prixUnitaire.value = val?.prixUnitaire ?? 0;
    unitesEnStock.value = val?.unitesEnStock ?? 0;
    niveauDeReappro.value = val?.niveauDeReappro ?? 0;
    indisponible.value = val?.indisponible ?? false;
    imageURL.value = val?.imageURL ?? '';
  },
  { immediate: true }
);

function submit() {
  if (!nom.value) {
    alert('Le nom est obligatoire');
    return;
  }

  emit('save', {
    reference: props.initial?.reference,
    nom: nom.value,
    quantiteParUnite: quantiteParUnite.value,
    prixUnitaire: Number(prixUnitaire.value),
    unitesEnStock: Number(unitesEnStock.value),
    niveauDeReappro: Number(niveauDeReappro.value),
    indisponible: indisponible.value,
    imageURL: imageURL.value,

    categorie: '/api/categories/' + fournisseur.value,
  });
}
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="modal">
      <h2>{{ initial ? 'Modifier' : 'Ajouter' }} un médicament</h2>

      <form @submit.prevent="submit">
        <label>
          <span>Nom</span>
          <input v-model="nom" required />
        </label>

        <label>
          <span>Quantité par unité</span>
          <input v-model="quantiteParUnite" required />
        </label>

        <label>
          <span>Prix unitaire (€)</span>
          <input
            v-model.number="prixUnitaire"
            type="number"
            step="0.01"
            required
          />
        </label>

        <label>
          <span>Unités en stock</span>
          <input v-model.number="unitesEnStock" type="number" required />
        </label>

        <label>
          <span>Niveau de réapprovisionnement</span>
          <input v-model.number="niveauDeReappro" type="number" />
        </label>

        <label>
          <span>URL de l'image</span>
          <input v-model="imageURL" type="url" />
        </label>

        <label class="checkbox">
          <input v-model="indisponible" type="checkbox" />
          <span>Indisponible</span>
        </label>

        <div class="form-actions">
          <button type="button" class="btn secondary" @click="emit('close')">
            Annuler
          </button>
          <button type="submit" class="btn primary">
            {{ initial ? 'Modifier' : 'Ajouter' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: var(--bg);
  padding: 32px;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal h2 {
  margin-top: 0;
}

form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label.checkbox {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

label span {
  font-weight: 500;
  color: var(--text-h);
}

input[type='text'],
input[type='number'],
input[type='url'] {
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 16px;
  background: var(--bg);
  color: var(--text-h);
}

input[type='checkbox'] {
  width: 18px;
  height: 18px;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.8;
}

.btn.primary {
  background: var(--accent);
  color: white;
  flex: 1;
}

.btn.secondary {
  background: var(--border);
  color: var(--text-h);
  flex: 1;
}
</style>
