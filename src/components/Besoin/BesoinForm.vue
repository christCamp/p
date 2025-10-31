<template>
  <div class="besoin-container">
    <div class="card">
      <div class="card-header">
        <h3>Créer une fiche de besoin</h3>
      </div>

      <div class="card-body">
        <form @submit.prevent="save">
          <section class="info-grid">
            <div class="field">
              <label>Date</label>
              <input type="date" v-model="form.date" />
            </div>

            <div class="field">
              <label>N° Fiche de besoin</label>
              <input type="text" v-model="form.numero" />
            </div>

            <div class="field">
              <label>Émetteur</label>
              <select v-model="form.emetteur">
                <option disabled value="">Sélectionnez un émetteur</option>
                <option>Mahile Emmanuel</option>
                <option>Autre</option>
              </select>
            </div>

            <div class="field">
              <label>Bénéficiaire</label>
              <input type="text" v-model="form.beneficiaire" />
            </div>

            <div class="field">
              <label>Type opération</label>
              <select v-model="form.typeOperation">
                <option disabled value="">Sélectionnez un type de dépense</option>
                <option>Fournitures</option>
                <option>Services</option>
              </select>
            </div>

            <div class="field">
              <label>Nature opération</label>
              <select v-model="form.natureOperation">
                <option disabled value="">Sélectionnez la nature de dépense</option>
                <option>Opération courante</option>
                <option>Investissement</option>
              </select>
            </div>
          </section>

          <h4>Détail opération</h4>

          <div class="table-wrap">
            <table class="items-table">
              <thead>
                <tr>
                  <th>Objet de dépense</th>
                  <th style="width:160px">Article</th>
                  <th style="width:100px">Quantité</th>
                  <th style="width:120px">Prix</th>
                  <th style="width:140px">Montant (F.CFA)</th>
                  <th style="width:80px">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(line, idx) in lines" :key="line.id">
                  <td>
                    <input type="text" v-model="line.objet" placeholder="Objet de dépense" />
                  </td>
                  <td>
                    <input type="text" v-model="line.article" placeholder="Article" />
                  </td>
                  <td>
                    <input type="number" min="0" v-model.number="line.quantite" />
                  </td>
                  <td>
                    <input type="number" min="0" step="0.01" v-model.number="line.prix" />
                  </td>
                  <td class="text-right">{{ formatNumber(line.quantite * line.prix) }}</td>
                  <td class="text-center">
                    <button type="button" class="btn-sm" @click="removeLine(idx)">Supprimer</button>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td class="text-right"><strong>Total</strong></td>
                  <td colspan="4" class="text-right"><strong>{{ formatNumber(total) }}</strong></td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="actions-row">
            <button type="button" class="btn-outline" @click="addLine">Nouvelle ligne</button>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-back" @click="goBack">Retour</button>
            <button type="submit" class="btn-primary">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'

const form = reactive({
  date: new Date().toISOString().slice(0, 10),
  numero: '',
  emetteur: '',
  beneficiaire: '',
  typeOperation: '',
  natureOperation: ''
})

let nextId = 1
const lines = ref([
  { id: nextId++, objet: '', article: '', quantite: 0, prix: 0 }
])

function addLine() {
  lines.value.push({ id: nextId++, objet: '', article: '', quantite: 0, prix: 0 })
}

function removeLine(index) {
  lines.value.splice(index, 1)
}

const total = computed(() => {
  return lines.value.reduce((s, l) => s + (Number(l.quantite || 0) * Number(l.prix || 0)), 0)
})

function formatNumber(value) {
  return Number(value || 0).toLocaleString('fr-FR')
}

function save() {
  // Placeholder: ici vous pourriez appeler une API
  const payload = {
    ...form,
    lignes: lines.value.map(l => ({ objet: l.objet, article: l.article, quantite: l.quantite, prix: l.prix }))
  }
  console.log('Enregistrer fiche de besoin', payload)
  alert('Fiche enregistrée (exemple). Voir console.')
}

function goBack() {
  // La navigation dépend de votre routeur; ici on utilise l'historique
  window.history.back()
}
</script>

<style scoped>
.besoin-container { padding: 16px }
.card { border: 1px solid #e2e8f0; border-radius: 4px; background:#fff }
.card-header { background:#1f365b; color:#fff; padding:12px 16px }
.card-header h3 { margin:0; font-size:16px }
.card-body { padding:16px }
.info-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; margin-bottom:12px }
.field label { display:block; font-weight:600; margin-bottom:6px }
.field input, .field select { width:100%; padding:6px 8px; border:1px solid #cbd5e1; border-radius:3px }
.table-wrap { overflow:auto; margin-top:8px }
.items-table { width:100%; border-collapse:collapse }
.items-table th, .items-table td { border:1px solid #e2e8f0; padding:8px }
.items-table input { width:100%; box-sizing:border-box; padding:4px }
.text-right { text-align:right }
.text-center { text-align:center }
.actions-row { margin-top:8px }
.btn-sm { padding:4px 8px; font-size:12px ; background-color: red;color: whitesmoke; }
.form-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:14px }
.btn-primary { background:#1f6feb; color:#fff; border:none; padding:8px 14px; border-radius:4px }
.btn-back { background:#2f6f78; color:#fff; border:none; padding:8px 14px; border-radius:4px }
.btn-outline { background:#fff; border:1px solid #cbd5e1; padding:6px 10px; border-radius:4px }
</style>
