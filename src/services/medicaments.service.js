import API from './api';

export async function getAllMedicaments() {
  const res = await API.get('/medicaments?size=100&sort=reference,desc');

  return res.data._embedded?.medicaments || [];
}

export function createMedicament(data) {
  console.log('📡 API POST envoyé :', data);

  return API.post('/medicaments', data);
}

export function updateMedicament(reference, data) {
  return API.put(`/medicaments/${reference}`, data);
}

export function deleteMedicament(reference) {
  return API.delete(`/medicaments/${reference}`);
}
