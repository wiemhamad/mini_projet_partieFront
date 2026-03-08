<script setup>
import { ref, onMounted, computed } from 'vue';

import MedicamentCard from './MedicamentCard.vue';
import MedicamentForm from './MedicamentForm.vue';
import SearchBar from './SearchBar.vue';

import {
  getAllMedicaments,
  deleteMedicament,
  updateMedicament,
  createMedicament,
} from '../services/medicaments.service';

const medicaments = ref([]);
const loading = ref(false);
const error = ref('');

const search = ref('');
const showForm = ref(false);
const editing = ref(null);

const filteredMedicaments = computed(() => {
  const s = search.value.toLowerCase();
  if (!s) return medicaments.value;

  return medicaments.value.filter((m) =>
    (m.nom || '').toLowerCase().includes(s)
  );
});

async function load() {
  try {
    console.log(' GET /medicaments');

    loading.value = true;

    medicaments.value = await getAllMedicaments();

    console.log('Médicaments reçus :', medicaments.value);
  } catch (e) {
    console.error(' Erreur GET :', e);

    error.value = 'Impossible de charger les médicaments.';
  } finally {
    loading.value = false;
  }
}

onMounted(load);

function openAdd() {
  editing.value = null;
  showForm.value = true;
}

function openEdit(med) {
  editing.value = { ...med };
  showForm.value = true;
}
async function onSave(payload) {
  console.log(' Payload envoyé :', payload);
  try {
    if (editing.value) {
      console.log(' PUT /medicaments/' + editing.value.reference);
      const res = await updateMedicament(editing.value.reference, payload);

      console.log(' Médicament modifié');

      const index = medicaments.value.findIndex(
        (m) => m.reference === editing.value.reference
      );

      medicaments.value[index] = res.data;
    } else {
      console.log(' POST /medicaments');
      const res = await createMedicament(payload);
      console.log(' Médicament ajouté :', res);

      medicaments.value.unshift(res.data);
    }

    showForm.value = false;
  } catch (err) {
    console.error('Erreur API :', err);
  }
}
async function onDelete(reference) {
  console.log(' DELETE /medicaments/' + reference);

  try {
    await deleteMedicament(reference);
    medicaments.value = medicaments.value.filter(
      (m) => m.reference !== reference
    );

    console.log('Médicament supprimé');
  } catch (err) {
    console.error(' DELETE ERROR :', err.response?.data);
  }
}

async function changeQte(med, delta) {
  console.log(' Modification stock :', med.nom);

  const newStock = med.unitesEnStock + delta;

  const payload = {
    nom: med.nom,
    quantiteParUnite: med.quantiteParUnite,
    prixUnitaire: med.prixUnitaire,
    unitesEnStock: newStock,
    niveauDeReappro: med.niveauDeReappro,
    indisponible: med.indisponible,
    imageURL: med.imageURL,
    categorie: med.categorie,
  };

  console.log(' Payload PUT :', payload);

  await updateMedicament(med.reference, payload);

  console.log(' Stock mis à jour :', newStock);

  med.unitesEnStock = newStock;
}
</script>

<template>
  <div class="container">
    <header class="header">
      <h1>Gestion des Médicaments</h1>
      <button class="btn primary" @click="openAdd">
        Ajouter un médicament
      </button>
    </header>

    <SearchBar v-model="search" />

    <div v-if="loading" class="loading">Chargement...</div>

    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else-if="filteredMedicaments.length === 0" class="empty">
      Aucun médicament trouvé
    </div>

    <div v-else class="grid">
      <MedicamentCard
        v-for="med in filteredMedicaments"
        :key="med.reference"
        :med="med"
        @edit="openEdit"
        @delete="onDelete"
        @plus="(m) => changeQte(m, 1)"
        @minus="(m) => changeQte(m, -1)"
      />
    </div>

    <MedicamentForm
      v-if="showForm"
      :initial="editing"
      @close="showForm = false"
      @save="onSave"
    />
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;
}

.header h1 {
  margin: 0;
  font-size: 32px;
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
}

.loading,
.error,
.empty {
  text-align: center;
  padding: 48px;
  color: var(--text);
  font-size: 18px;
}

.error {
  color: #ef4444;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .header {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
